const express = require("express");
const router = express.Router();
const db = require("../db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs"); // ✅ ADDED
const path = require("path");
const fs = require("fs");

const { uploadPlaceImage } = require("../middleware/uploadMiddleware");

const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

/* ========================================================
   ==================== ADMIN STATS =======================
   ======================================================== */

router.get("/stats", verifyToken, verifyAdmin, async (req, res) => {
  const stats = {
    users: { total: 0, admin: 0, owner: 0, customer: 0 },
    places: { total: 0, pending: 0, approved: 0, rejected: 0 },
    bookings: { total: 0 },
    recent: []
  };

  try {
    // 1. User stats
    try {
      const [userRows] = await db.promise().query("SELECT role, COUNT(*) as count FROM users GROUP BY role");
      userRows.forEach(r => {
        const role = (r.role || "").toLowerCase();
        if (stats.users.hasOwnProperty(role)) {
          stats.users[role] = r.count;
          stats.users.total += r.count;
        }
      });
    } catch (e) { console.error("User stats error:", e); }

    // 2. Place stats
    try {
      const [placeRows] = await db.promise().query("SELECT status, COUNT(*) as count FROM places GROUP BY status");
      placeRows.forEach(r => {
        const status = (r.status || "").toLowerCase();
        if (stats.places.hasOwnProperty(status)) {
          stats.places[status] = r.count;
          stats.places.total += r.count;
        }
      });
    } catch (e) { console.error("Place stats error:", e); }

    // 3. Booking stats
    try {
      const [bookingRows] = await db.promise().query("SELECT COUNT(*) as total FROM reservations");
      stats.bookings = { total: bookingRows[0]?.total || 0 };
    } catch (e) { console.error("Booking stats error:", e); }

    // 4. Recent activity - Fix: Order by ID since created_at missing
    try {
      const [recentRows] = await db.promise().query(
        "SELECT 'place' as type, name, status, id as created_at FROM places ORDER BY id DESC LIMIT 5"
      );
      stats.recent = recentRows;
    } catch (e) { console.error("Recent activity error:", e); }

    res.json(stats);
  } catch (err) {
    console.error("Critical error in stats route:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

/* ========================================================
   ================== SYSTEM SETTINGS =====================
   ======================================================== */

router.get("/settings", async (req, res) => {
  try {
    const [results] = await db.promise().query("SELECT * FROM settings");
    const settings = {};
    results.forEach(r => { 
      if (r.setting_key) settings[r.setting_key] = r.setting_value; 
    });
    res.json(settings);
  } catch (err) {
    console.error("Error fetching settings:", err);
    res.json({ fuel_price: "370" }); // Fallback to default
  }
});

router.put("/settings", verifyToken, verifyAdmin, async (req, res) => {
  const settings = req.body;
  try {
    const queries = Object.keys(settings).map(key => {
      return db.promise().query(
        "INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?",
        [key, settings[key], settings[key]]
      );
    });

    await Promise.all(queries);
    res.json({ message: "Settings updated successfully" });
  } catch (err) {
    console.error("Error updating settings:", err);
    res.status(500).json({ message: "Error updating settings" });
  }
});

/* ========================================================
   =================== ADMIN LOGIN ========================
   ======================================================== */

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND role = 'admin'";

  db.query(sql, [email], async (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: "Admin not found" });
    }

    const admin = results[0];

    // ✅ bcrypt password compare (DB hash vs entered password)
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // ✅ IMPORTANT: use same secret as authMiddleware (process.env.JWT_SECRET)
    const token = jwt.sign(
      { id: admin.id, role: admin.role },
      process.env.JWT_SECRET || "findplace_secret",
      { expiresIn: "1d" }
    );

    res.json({ token });
  });
});

/* ========================================================
   =============== IMAGE STORAGE CONFIG ===================
   ======================================================== */

const upload = uploadPlaceImage; // ✅ FIX 10: validated, 5MB limit, images only


/* ========================================================
   ======================= USERS ==========================
   ======================================================== */

/* ================= GET ALL USERS ================= */
router.get("/users", verifyToken, verifyAdmin, (req, res) => {
  const sql = "SELECT id, name, email, role FROM users";

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(result);
  });
});

/* ================= CHANGE USER ROLE ================= */
router.put("/users/:id/role", verifyToken, verifyAdmin, (req, res) => {
  const { role } = req.body;
  const userId = req.params.id;

  if (!role) {
    return res.status(400).json({ message: "Role is required" });
  }

  const sql = "UPDATE users SET role = ? WHERE id = ?";

  db.query(sql, [role, userId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Role update failed" });
    }
    res.json({ message: "Role updated successfully" });
  });
});

/* ================= DELETE USER ================= */
router.delete("/users/:id", verifyToken, verifyAdmin, (req, res) => {
  const userId = req.params.id;

  db.query("DELETE FROM users WHERE id = ?", [userId], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Delete failed" });
    }
    res.json({ message: "User deleted successfully" });
  });
});

/* ========================================================
   ======================= PLACES =========================
   ======================================================== */

/* ================= GET ALL PLACES ================= */
router.get("/places", verifyToken, verifyAdmin, (req, res) => {
  const sql = `
    SELECT places.*, users.name AS owner_name, users.email AS owner_email
    FROM places
    JOIN users ON places.owner_id = users.id
    ORDER BY places.status ASC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});

/* ================= APPROVE PLACE ================= */
router.put("/places/:id/approve", verifyToken, verifyAdmin, (req, res) => {
  db.query(
    "UPDATE places SET status = 'approved' WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Approval failed" });
      }
      res.json({ message: "Place approved" });
    }
  );
});

/* ================= REJECT PLACE ================= */
router.put("/places/:id/reject", verifyToken, verifyAdmin, (req, res) => {
  db.query(
    "UPDATE places SET status = 'rejected' WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Rejection failed" });
      }
      res.json({ message: "Place rejected" });
    }
  );
});

/* ================= DELETE PLACE ================= */
router.delete("/places/:id", verifyToken, verifyAdmin, (req, res) => {
  db.query(
    "DELETE FROM places WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Delete failed" });
      }
      res.json({ message: "Place deleted by admin" });
    }
  );
});

/* ================= UPDATE PLACE IMAGE ================= */
router.put(
  "/places/:id/image",
  verifyToken,
  verifyAdmin,
  upload.single("image"),
  (req, res) => {
    const placeId = req.params.id;

    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    const newImage = req.file.filename;

    db.query(
      "SELECT image FROM places WHERE id = ?",
      [placeId],
      (err, results) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: "Database error" });
        }

        if (results.length === 0) {
          return res.status(404).json({ message: "Place not found" });
        }

        const oldImage = results[0].image;

        db.query(
          "UPDATE places SET image = ? WHERE id = ?",
          [newImage, placeId],
          (err) => {
            if (err) {
              console.error(err);
              return res.status(500).json({ message: "Image update failed" });
            }

            if (oldImage) {
              const oldPath = path.join("uploads", oldImage);
              if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
            }

            res.json({
              message: "Place image updated successfully",
              image: newImage,
            });
          }
        );
      }
    );
  }
);

/* ========================================================
   ================ POPULAR TRAVELER LINKS ================
   ======================================================== */

const DEFAULT_POPULAR_LINKS = [
  ["Domestic cities", "Ella hotels", "Ella"],
  ["Domestic cities", "Kandy hotels", "Kandy"],
  ["Domestic cities", "Nuwara Eliya hotels", "Nuwara Eliya"],
  ["Domestic cities", "Bentota hotels", "Bentota"],
  ["Domestic cities", "Weligama hotels", "Weligama"],
  ["Domestic cities", "Mirissa hotels", "Mirissa"],
  ["Domestic cities", "Hatton hotels", "Hatton"],
  ["Domestic cities", "Galle hotels", "Galle"],
  ["Domestic cities", "Anuradhapura hotels", "Anuradhapura"],
  ["Domestic cities", "Negombo hotels", "Negombo"],
  ["Domestic cities", "Haputale hotels", "Haputale"],
  ["Domestic cities", "Ahangama hotels", "Ahangama"],
  ["Domestic cities", "Polonnaruwa hotels", "Polonnaruwa"],
  ["Domestic cities", "Jaffna hotels", "Jaffna"],
  ["Domestic cities", "Colombo hotels", "Colombo"],
  ["Domestic cities", "Pasikuda hotels", "Pasikuda"],
  ["Domestic cities", "Hikkaduwa hotels", "Hikkaduwa"],
  ["Domestic cities", "Habarana hotels", "Habarana"],
  ["Domestic cities", "Trincomalee hotels", "Trincomalee"],
  ["Domestic cities", "Tangalle hotels", "Tangalle"],
  ["Coastal Gems", "Bentota resorts", "Bentota"],
  ["Coastal Gems", "Mirissa villas", "Mirissa"],
  ["Coastal Gems", "Hikkaduwa cabanas", "Hikkaduwa"],
  ["Coastal Gems", "Trincomalee hotels", "Trincomalee"],
  ["Coastal Gems", "Tangalle resorts", "Tangalle"],
  ["Coastal Gems", "Arugam Bay surf stays", "Arugam Bay"],
  ["Coastal Gems", "Weligama villas", "Weligama"],
  ["Coastal Gems", "Matara hotels", "Matara"],
  ["Coastal Gems", "Pasikuda resorts", "Pasikuda"],
  ["Coastal Gems", "Kalpitiya camps", "Kalpitiya"],
  ["Coastal Gems", "Dickwella villas", "Dickwella"],
  ["Coastal Gems", "Nilaveli hotels", "Nilaveli"],
  ["Coastal Gems", "Unawatuna villas", "Unawatuna"],
  ["Coastal Gems", "Ahungalla hotels", "Ahungalla"],
  ["Coastal Gems", "Beruwala resorts", "Beruwala"],
  ["Nature & Culture", "Sigiriya lodges", "Sigiriya"],
  ["Nature & Culture", "Dambulla hotels", "Dambulla"],
  ["Nature & Culture", "Yala safari camps", "Yala"],
  ["Nature & Culture", "Wilpattu lodges", "Wilpattu"],
  ["Nature & Culture", "Udawalawa stays", "Udawalawa"],
  ["Nature & Culture", "Belihuloya eco resorts", "Belihuloya"],
  ["Nature & Culture", "Knuckles forest lodges", "Knuckles"],
  ["Nature & Culture", "Kitulgala adventure camps", "Kitulgala"],
  ["Nature & Culture", "Sinharaja eco lodges", "Sinharaja"],
  ["Nature & Culture", "Ella cabanas", "Ella"],
];

let popularTableReady = false;
async function ensurePopularLinksTable() {
  if (popularTableReady) return;
  await db.promise().query(`
    CREATE TABLE IF NOT EXISTS popular_links (
      id INT AUTO_INCREMENT PRIMARY KEY,
      category VARCHAR(100) NOT NULL,
      label VARCHAR(120) NOT NULL,
      search_keyword VARCHAR(120) DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  const [countRows] = await db.promise().query("SELECT COUNT(*) as cnt FROM popular_links");
  if ((countRows[0]?.cnt || 0) === 0) {
    await db.promise().query(
      "INSERT INTO popular_links (category, label, search_keyword) VALUES ?",
      [DEFAULT_POPULAR_LINKS]
    );
  }
  popularTableReady = true;
}

router.get("/popular-links", async (req, res) => {
  try {
    await ensurePopularLinksTable();
    const [rows] = await db.promise().query(
      "SELECT id, category, label, search_keyword FROM popular_links ORDER BY id ASC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching popular links:", err);
    res.status(500).json({ message: "Failed to load popular links" });
  }
});

router.post("/popular-links", verifyToken, verifyAdmin, async (req, res) => {
  try {
    await ensurePopularLinksTable();
    const category = (req.body.category || "").trim();
    const label = (req.body.label || "").trim();
    const searchKeyword = (req.body.search_keyword || label.split(" ")[0] || "").trim();

    if (!category || !label) {
      return res.status(400).json({ message: "Category and label are required" });
    }

    const [result] = await db.promise().query(
      "INSERT INTO popular_links (category, label, search_keyword) VALUES (?, ?, ?)",
      [category, label, searchKeyword]
    );

    res.status(201).json({
      id: result.insertId,
      category,
      label,
      search_keyword: searchKeyword,
    });
  } catch (err) {
    console.error("Error adding popular link:", err);
    res.status(500).json({ message: "Failed to add popular link" });
  }
});

router.delete("/popular-links/:id", verifyToken, verifyAdmin, async (req, res) => {
  try {
    await ensurePopularLinksTable();
    const { id } = req.params;
    await db.promise().query("DELETE FROM popular_links WHERE id = ?", [id]);
    res.json({ message: "Popular link deleted" });
  } catch (err) {
    console.error("Error deleting popular link:", err);
    res.status(500).json({ message: "Failed to delete popular link" });
  }
});

module.exports = router;
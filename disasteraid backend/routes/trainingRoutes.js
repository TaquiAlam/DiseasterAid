// 📘 Get tutorial notes (instead of inventory resources)
router.get("/resources", async (req, res) => {
  try {
    const notes = [
      {
        title: "Earthquake Safety",
        content: "Stay away from windows, take cover under strong furniture, and evacuate calmly after shaking stops."
      },
      {
        title: "Flood Preparedness",
        content: "Move to higher ground, avoid walking through moving water, and keep emergency kits ready."
      },
      {
        title: "Fire Safety",
        content: "Stop, drop, and roll if clothes catch fire. Do not use elevators during fire evacuation."
      },
      {
        title: "Cyclone/Storm",
        content: "Stay indoors, secure windows/doors, and keep battery-powered lights and radio."
      }
    ];
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

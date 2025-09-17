
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await api.post("/api/training/volunteer", form);
    if (res.data.volunteer && res.data.volunteer._id) {
      navigate("/slot-booking", { state: { volunteerId: res.data.volunteer._id } });
    } else {
      alert("Volunteer not saved properly!");
    }
  } catch (err) {
    console.error(err);
    alert("Failed to register volunteer");
  }
};
export default function Trainingform() {
  // yaha tumhara pura form code hai
}

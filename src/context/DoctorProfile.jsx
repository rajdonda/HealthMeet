import { useState } from "react";
import { db, storage, auth } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function DoctorProfile() {
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [experience, setExperience] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = "";

      if (image) {
        const imgRef = ref(storage, `doctorImages/${image.name}_${Date.now()}`);
        await uploadBytes(imgRef, image);
        imageUrl = await getDownloadURL(imgRef);
      }

      // Firestore add
      const uid = auth.currentUser.uid;
      const id = Date.now().toString();

      await setDoc(doc(db, "doctors", id), {
        id,
        name,
        specialty,
        experience,
        imageUrl,
        createdBy: uid,
      });

      alert("Doctor profile added!");
      setName("");
      setSpecialty("");
      setExperience("");
      setImage(null);

    } catch (err) {
      alert(err.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add Doctor Profile</h2>

      <form onSubmit={handleUpload}>
        <input
          type="text"
          placeholder="Doctor Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br/><br/>

        <input
          type="text"
          placeholder="Specialty"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          required
        /><br/><br/>

        <input
          type="text"
          placeholder="Experience (e.g., 5 years)"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          required
        /><br/><br/>

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        /><br/><br/>

        <button disabled={loading}>
          {loading ? "Uploading..." : "Save Doctor Profile"}
        </button>
      </form>
    </div>
  );
}

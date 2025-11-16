import React, { useEffect, useState } from "react";
import "./Profile.css";
import NanComponents from '../../components/NavComponents';
const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // 📦 جلب بيانات المستخدم
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("لم يتم العثور على رمز الدخول. سجل الدخول أولاً.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("https://maxim-test.courseszone-eg.com/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error("حدث خطأ أثناء جلب البيانات");

        const data = await response.json();
        setProfile({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ✏️ تحديث القيم في الفورم
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 💾 حفظ التعديلات
  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    const token = localStorage.getItem("token");

    try {
      const response = await fetch("https://maxim-test.courseszone-eg.com/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      });

      if (!response.ok) throw new Error("فشل حفظ التعديلات");

      alert("تم حفظ البيانات بنجاح ✅");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // 🧭 عرض الحالات المختلفة
  if (loading) return <p>جارٍ تحميل البيانات...</p>;
  if (error) return <p style={{ color: "red" }}>⚠️ خطأ: {error}</p>;

 return (
  <>
  <div className="profile-container">
    <div className="profile-box">
      <h2>الملف الشخصي</h2>

      <form onSubmit={handleSave}>
        <div>
          <label>الاسم</label>
          <input
            name="name"
            value={profile.name}
            onChange={handleChange}
            type="text"
          />
        </div>

        <div>
          <label>البريد الإلكتروني</label>
          <input
            name="email"
            value={profile.email}
            onChange={handleChange}
            type="email"
          />
        </div>

        <div>
          <label>رقم الهاتف</label>
          <input
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            type="text"
          />
        </div>

        <div>
          <label>العنوان</label>
          <input
            name="address"
            value={profile.address}
            onChange={handleChange}
            type="text"
          />
        </div>

        <button type="submit" disabled={saving}>
          {saving ? "جارٍ الحفظ..." : "حفظ التعديلات"}
        </button>
      </form>
    </div>
  </div>
</>

);
};

export default Profile;

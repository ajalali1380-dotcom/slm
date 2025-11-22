// src/app/admin/page.tsx - پنل مدیریت کامل با قابلیت ویرایش همه چیز بدون کد
"use client";
import { useState, useEffect } from 'react';
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { app } from '@/lib/firebase'; // فرض بر اینکه firebase config در lib/firebase.js داری

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export default function AdminPanel() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [storeName, setStoreName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [themeColor, setThemeColor] = useState('#0F310F');
  const [contactNumber, setContactNumber] = useState('');
  const [instagramLink, setInstagramLink] = useState('');
  const [aboutUs, setAboutUs] = useState('');
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', discount: '', imageFile: null });
  const [editingProduct, setEditingProduct] = useState(null);
  const [banners, setBanners] = useState([]);
  const [newBanner, setNewBanner] = useState({ title: '', imageFile: null });
  const [editingBanner, setEditingBanner] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        loadData();
      }
    });
    return unsubscribe;
  }, []);

  const loadData = async () => {
    // بارگذاری تنظیمات فروشگاه
    const settingsSnap = await getDocs(collection(db, 'settings'));
    if (!settingsSnap.empty) {
      const settingsData = settingsSnap.docs[0].data();
      setStoreName(settingsData.storeName || 'ایران مارکت');
      setLogoUrl(settingsData.logoUrl || '');
      setThemeColor(settingsData.themeColor || '#0F310F');
      setContactNumber(settingsData.contactNumber || '');
      setInstagramLink(settingsData.instagramLink || '');
      setAboutUs(settingsData.aboutUs || '');
    }

    // بارگذاری محصولات
    const productsSnap = await getDocs(collection(db, 'products'));
    setProducts(productsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

    // بارگذاری بنرها
    const bannersSnap = await getDocs(collection(db, 'banners'));
    setBanners(bannersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      alert('خطا در ورود: ' + error.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const uploadFile = async (file) => {
    if (!file) return null;
    const storageRef = ref(storage, `images/${Date.now()}_${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);
    return new Promise((resolve, reject) => {
      uploadTask.on(
        'state_changed',
        null,
        reject,
        () => getDownloadURL(uploadTask.snapshot.ref).then(resolve)
      );
    });
  };

  const saveSettings = async () => {
    const logoNewUrl = logoFile ? await uploadFile(logoFile) : logoUrl;
    const settingsData = {
      storeName,
      logoUrl: logoNewUrl,
      themeColor,
      contactNumber,
      instagramLink,
      aboutUs
    };
    const settingsRef = doc(db, 'settings', 'main');
    await updateDoc(settingsRef, settingsData);
    alert('تنظیمات ذخیره شد!');
  };

  const addOrUpdateProduct = async () => {
    const imageUrl = newProduct.imageFile ? await uploadFile(newProduct.imageFile) : (editingProduct ? editingProduct.imageUrl : '');

    const productData = {
      name: newProduct.name,
      price: newProduct.price,
      description: newProduct.description,
      discount: newProduct.discount,
      imageUrl
    };

    if (editingProduct) {
      await updateDoc(doc(db, 'products', editingProduct.id), productData);
    } else {
      await addDoc(collection(db, 'products'), productData);
    }
    setNewProduct({ name: '', price: '', description: '', discount: '', imageFile: null });
    setEditingProduct(null);
    loadData();
    alert('محصول ذخیره شد!');
  };

  const editProduct = (product) => {
    setNewProduct({
      name: product.name,
      price: product.price,
      description: product.description,
      discount: product.discount,
      imageFile: null
    });
    setEditingProduct(product);
  };

  const removeProduct = async (id) => {
    await deleteDoc(doc(db, 'products', id));
    loadData();
  };

  // مشابه برای بنرها
  const addOrUpdateBanner = async () => {
    const imageUrl = newBanner.imageFile ? await uploadFile(newBanner.imageFile) : (editingBanner ? editingBanner.imageUrl : '');

    const bannerData = {
      title: newBanner.title,
      imageUrl
    };

    if (editingBanner) {
      await updateDoc(doc(db, 'banners', editingBanner.id), bannerData);
    } else {
      await addDoc(collection(db, 'banners'), bannerData);
    }
    setNewBanner({ title: '', imageFile: null });
    setEditingBanner(null);
    loadData();
    alert('بنر ذخیره شد!');
  };

  const editBanner = (banner) => {
    setNewBanner({
      title: banner.title,
      imageFile: null
    });
    setEditingBanner(banner);
  };

  const removeBanner = async (id) => {
    await deleteDoc(doc(db, 'banners', id));
    loadData();
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center">ورود به پنل مدیریت</h1>
          <input
            type="email"
            placeholder="ایمیل"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded mb-4"
          />
          <input
            type="password"
            placeholder="پسورد"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded mb-6"
          />
          <button onClick={handleLogin} className="w-full p-3 bg-blue-600 text-white rounded">
            ورود
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">پنل مدیریت فروشگاه</h1>
        <button onClick={handleLogout} className="p-2 bg-red-600 text-white rounded">
          خروج
        </button>
      </div>

      {/* تنظیمات عمومی */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">تنظیمات عمومی</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            placeholder="اسم فروشگاه"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            className="p-3 border rounded"
          />
          <input
            type="file"
            onChange={(e) => setLogoFile(e.target.files[0])}
            className="p-3 border rounded"
          />
          <input
            type="color"
            value={themeColor}
            onChange={(e) => setThemeColor(e.target.value)}
            className="p-3 border rounded"
          />
          <input
            placeholder="شماره تماس"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            className="p-3 border rounded"
          />
          <input
            placeholder="لینک اینستاگرام"
            value={instagramLink}
            onChange={(e) => setInstagramLink(e.target.value)}
            className="p-3 border rounded"
          />
          <textarea
            placeholder="درباره ما"
            value={aboutUs}
            onChange={(e) => setAboutUs(e.target.value)}
            className="p-3 border rounded col-span-2"
            rows={4}
          />
        </div>
        <button onClick={saveSettings} className="mt-6 p-3 bg-green-600 text-white rounded w-full">
          ذخیره تنظیمات
        </button>
      </div>

      {/* محصولات */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">مدیریت محصولات</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <input
            placeholder="نام محصول"
            value={newProduct.name}
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            className="p-3 border rounded"
          />
          <input
            placeholder="قیمت"
            value={newProduct.price}
            onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
            className="p-3 border rounded"
          />
          <input
            placeholder="تخفیف %"
            value={newProduct.discount}
            onChange={(e) => setNewProduct({...newProduct, discount: e.target.value})}
            className="p-3 border rounded"
          />
          <textarea
            placeholder="توضیحات"
            value={newProduct.description}
            onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
            className="p-3 border rounded col-span-3"
            rows={3}
          />
          <input
            type="file"
            onChange={(e) => setNewProduct({...newProduct, imageFile: e.target.files[0]})}
            className="p-3 border rounded col-span-3"
          />
          <button onClick={addOrUpdateProduct} className="col-span-3 p-3 bg-blue-600 text-white rounded">
            {editingProduct ? 'ویرایش محصول' : 'اضافه محصول'}
          </button>
        </div>

        <div className="space-y-4">
          {products.map((p) => (
            <div key={p.id} className="border p-4 rounded-lg flex justify-between items-center">
              <div>
                <h3 className="font-bold">{p.name}</h3>
                <p>{p.price} تومان - تخفیف {p.discount}%</p>
                <img src={p.imageUrl} alt={p.name} className="w-20 h-20 object-cover mt-2" />
              </div>
              <div>
                <button onClick={() => editProduct(p)} className="bg-yellow-500 text-white px-4 py-2 rounded mx-2">
                  ویرایش
                </button>
                <button onClick={() => removeProduct(p.id)} className="bg-red-600 text-white px-4 py-2 rounded">
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* بنرها */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">مدیریت بنرها</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input
            placeholder="عنوان بنر"
            value={newBanner.title}
            onChange={(e) => setNewBanner({...newBanner, title: e.target.value})}
            className="p-3 border rounded"
          />
          <input
            type="file"
            onChange={(e) => setNewBanner({...newBanner, imageFile: e.target.files[0]})}
            className="p-3 border rounded"
          />
          <button onClick={addOrUpdateBanner} className="col-span-2 p-3 bg-blue-600 text-white rounded">
            {editingBanner ? 'ویرایش بنر' : 'اضافه بنر'}
          </button>
        </div>

        <div className="space-y-4">
          {banners.map((b) => (
            <div key={b.id} className="border p-4 rounded-lg flex justify-between items-center">
              <div>
                <h3 className="font-bold">{b.title}</h3>
                <img src={b.imageUrl} alt={b.title} className="w-32 h-16 object-cover mt-2" />
              </div>
              <div>
                <button onClick={() => editBanner(b)} className="bg-yellow-500 text-white px-4 py-2 rounded mx-2">
                  ویرایش
                </button>
                <button onClick={() => removeBanner(b.id)} className="bg-red-600 text-white px-4 py-2 rounded">
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

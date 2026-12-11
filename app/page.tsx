"use client";
import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    namaPekerja: '', uraian: '', tanggalLembur: '', jamMulai: '', jamSelesai: ''
  });

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h1 style={{ color: '#1e3a8a', textAlign: 'center' }}>Buat Surat Lembur</h1>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nama Tenaga Alih Daya</label>
        <input type="text" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
          onChange={(e) => setFormData({...formData, namaPekerja: e.target.value})} />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Uraian Pekerjaan</label>
        <textarea style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
          onChange={(e) => setFormData({...formData, uraian: e.target.value})} />
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Tanggal Lembur</label>
          <input type="date" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
            onChange={(e) => setFormData({...formData, tanggalLembur: e.target.value})} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Jam Mulai</label>
          <input type="time" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
            onChange={(e) => setFormData({...formData, jamMulai: e.target.value})} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Jam Selesai</label>
          <input type="time" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
            onChange={(e) => setFormData({...formData, jamSelesai: e.target.value})} />
        </div>
      </div>

      <button style={{ width: '100%', padding: '12px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' }}>
        Simpan & Generate PDF
      </button>
    </div>
  );
}

// 1. إضافة State أو Register من react-hook-form
const [totalUnits, setTotalUnits] = useState<number>(initialData?.total_units || 1);

// 2. تضمين total_units في formData عند الإرسال
const formDataToSubmit = {
  ...data,
  total_units: Number(totalUnits),
};

// 3. إضافة الحقل في الـ UI (قسم المخزون والتوفر)
<div>
  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#2C323A]">
    Nombre de véhicules disponibles (Stock)
  </label>
  <input
    type="number"
    min={1}
    max={100}
    value={totalUnits}
    onChange={(e) => setTotalUnits(Math.max(1, parseInt(e.target.value) || 1))}
    className="w-full rounded-xl border border-gray-200 bg-[#FAF8F5] p-3 text-sm focus:border-[#C9956B] focus:outline-none"
    placeholder="Ex: 3 (Si vous possédez 3 voitures identiques)"
    required
  />
  <p className="mt-1 text-[11px] text-gray-500">
    Permet de gérer les réservations simultanées pour ce modèle sans surréservation (Overbooking).
  </p>
</div>
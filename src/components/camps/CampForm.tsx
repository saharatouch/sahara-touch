// 1. State / Form value
const [totalUnits, setTotalUnits] = useState<number>(initialData?.total_units || 1);

// 2. Submit handler
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const payload = {
    // ... تفاصيل المخيم الأخرى
    total_units: Number(totalUnits),
  };

  // call Server Action / Supabase
};

// 3. UI Component Section
<div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
  <h3 className="text-base font-bold text-[#2C323A] mb-4">
    Capacité & Stock du Campement
  </h3>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    <div>
      <label className="mb-2 block text-xs font-bold text-[#2C323A]">
        Nombre d'unités / tentes disponibles
      </label>
      <input
        type="number"
        min={1}
        value={totalUnits}
        onChange={(e) => setTotalUnits(Math.max(1, parseInt(e.target.value) || 1))}
        className="w-full rounded-xl border border-gray-200 bg-[#FAF8F5] p-3 text-sm focus:border-[#C9956B] focus:outline-none"
        required
      />
      <p className="mt-1 text-[11px] text-gray-400">
        Nombre total de tentes/logements réservables pour ce bivouac.
      </p>
    </div>
  </div>
</div>
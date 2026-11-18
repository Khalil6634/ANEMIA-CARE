import { Filter, Search } from "lucide-react";
import TableApp from "@/components/FixedComponents/Table";
import Dropdown from "@/components/FixedComponents/dropdown";
import { useState } from "react";

const Peserta = () => {
  const [OpenAlertDialog, setIsOpenAlertDialog] = useState<boolean>(false);

  return (
    <div className="w-full mx-auto p-3 sm:p-6 lg:p-8 space-y-6">
      <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-800 text-base">
              Kumpulan Data Siswa
            </h3>
            <p className="text-xs text-slate-400">
              Pencatatan real-time kepatuhan minum TTD
            </p>
          </div>

          {/* Fitur Pencarian & Filter ala Dashboard Profesional */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-48">
              <input
                type="text"
                placeholder="Cari siswa..."
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 pl-8 focus:outline-none focus:border-rose-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
            <button className="text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-2 rounded-xl transition-colors flex items-center gap-1 shrink-0 cursor-pointer">
              <Filter className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>

        {/* List Aktivitas Siswa */}
        <div className="space-y-3">
          <TableApp openIndex={OpenAlertDialog} Dialog={setIsOpenAlertDialog} data={[]} />
        </div>
      </div>
    </div>
  );
};

export default Peserta;

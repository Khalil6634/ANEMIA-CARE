import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ClipboardEdit } from "lucide-react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import Dropdown from "@/components/FixedComponents/dropdown";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

interface Siswa {
  name: string;
  class: string;
  time: string;
  status: string;
}

const recentLogs: Siswa[] = [
  {
    name: "Siti Aminah",
    class: "XI IPA 1",
    time: "09:30 WIB",
    status: "sudah",
  },
  {
    name: "Ahmad Fauzi",
    class: "XI IPS 2",
    time: "10:15 WIB",
    status: "sudah",
  },
  {
    name: "Dewi Lestari",
    class: "X MIPA 3",
    time: "-",
    status: "belum",
  },
  {
    name: "Budi Santoso",
    class: "XII IPA 2",
    time: "08:45 WIB",
    status: "sudah",
  },
  {
    name: "Rina Melati",
    class: "X IPS 1",
    time: "10:50 WIB",
    status: "sudah",
  },
];

interface propsTable {
  openIndex?: boolean;
  data: Siswa[];
  Dialog: (state: any) => void;
}

const TableApp = (props: propsTable) => {
  return (
    <>
      <Table className="rounded-2xl">
        <TableHeader className="bg-gray-200/30">
          <TableRow>
            <TableHead className="w-25 text-sm">No</TableHead>
            <TableHead className="text-sm">No Surat</TableHead>
            <TableHead>Perihal</TableHead>
            <TableHead>Dari</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recentLogs.map((value, index) => (
            <TableRow key={index}>
              <TableCell className="text-xs">{index + 1}</TableCell>
              <TableCell>
                <p className="text-xs">{value.name}</p>
              </TableCell>
              <TableCell>
                <p className="text-xs">{value.class}</p>
              </TableCell>
              <TableCell>
                <p className="text-xs">{value.time}</p>
              </TableCell>
              <TableCell className="w-30">
                <div
                  className={`p-1 flex items-center gap-1 justify-center text-xs w-20 ${value.status === "sudah" ? "bg-green-300 text-green-500" : "bg-red-300 text-red-500"} rounded-md text-center`}
                >
                  {value.status === "sudah" ? (
                    <CheckCircle2 size={10} />
                  ) : (
                    <AlertCircle size={10} />
                  )}
                  {value.status}
                </div>
              </TableCell>
              <TableCell className="flex justify-end">
                <Button
                  variant="outline"
                  onClick={() => props.Dialog((state) => !state)}
                >
                  <ClipboardEdit className="font-thin" />
                  <Dropdown
                    open={props.openIndex}
                    props={[]}
                    OpenFunction={() => props.Dialog((state) => !state)}
                  />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter className="w-full flex bg-transparent p-2 justify-end items-end">
          <TableRow>
            <TableCell colSpan={6}>
              <div className="flex items-center justify-between">
                <Button variant="outline">
                  <ChevronLeft />
                </Button>
                <section className="p-2 w-10 text-center bg-gray-100">
                  0
                </section>
                <Button variant="outline">
                  <ChevronRight />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </>
  );
};

export default TableApp;

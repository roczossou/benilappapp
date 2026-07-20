import { useState } from "react";
import { useApiQuery, useApiMutation } from "../../hooks/useApi";
import { formationApi } from "../../services/endpoints";
import { STATUT_INSCRIPTION, STATUS_COLORS } from "../../utils/constants";
import DataTable from "../../components/Common/DataTable";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

const InscriptionsList = () => {
  const { data, isLoading } = useApiQuery("admin-inscriptions", () =>
    formationApi.getAdminInscriptions(),
  );
  const { mutate: updateStatus } = useApiMutation(
    ({ id, status }) => formationApi.updateInscription(id, { status }),
    { invalidateKeys: ["admin-inscriptions"], successMsg: "Statut mis à jour" },
  );


  const columns = [
    {
      key: "name",
      label: "Nom",
      render: (val) => (
        <span className="font-medium text-white">{val}</span>
      ),
    },
    {
      key: "email",
      label: "Email",
      render: (val) => (
        <span className="text-[#DCE0E5]">{val}</span>
      ),
    },
    {
      key: "phone",
      label: "Téléphone",
      render: (val) => (
        <span className="text-[#7B899D]">{val}</span>
      ),
    },
    {
      key: "formation",
      label: "Formation",
      render: (val) => val?.titre || val,
    },
    {
      key: "status",
      label: "Statut",
      render: (val, row) => (
        <select
          value={val}
          onChange={(e) => updateStatus({ id: row.id, status: e.target.value })}
          className={`text-xs px-2 py-1 rounded-full font-medium border-0 bg-transparent cursor-pointer ${STATUS_COLORS[val]}`}
        >
          {Object.entries(STATUT_INSCRIPTION).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: "registered_at",
      label: "Date",
      render: (val) =>
        val ? format(new Date(val), "dd MMM yyyy", { locale: fr }) : "—",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Inscriptions</h1>
        <p className="text-sm text-[#7B899D] mt-1">
          {data?.results?.length} inscription(s)
        </p>
      </div>
      <DataTable
        columns={columns}
        data={data?.results}
        isLoading={isLoading}
        searchPlaceholder="Rechercher..."
        emptyMessage="Aucune inscription"
      />
    </div>
  );
};

export default InscriptionsList;

import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function Claims() {
  const [claimAmount, setClaimAmount] =
    useState("");

  const [deductible, setDeductible] =
    useState("");

  const [claims, setClaims] = useState([]);

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    try {
      const res = await api.get("/claims");

      setClaims(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const calculateClaim = async (e) => {
    e.preventDefault();

    try {
      await api.post("/claims/calculate", {
        claimAmount: Number(claimAmount),
        deductible: Number(deductible),
      });

      setClaimAmount("");
      setDeductible("");

      fetchClaims();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Claim Payout Calculator
      </h1>

      {/* Claim Form */}

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <form
          onSubmit={calculateClaim}
          className="grid md:grid-cols-3 gap-4"
        >
          <input
            type="number"
            placeholder="Claim Amount"
            value={claimAmount}
            onChange={(e) =>
              setClaimAmount(e.target.value)
            }
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="number"
            placeholder="Deductible"
            value={deductible}
            onChange={(e) =>
              setDeductible(e.target.value)
            }
            className="border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            className="bg-green-600 text-white rounded-lg px-4 py-3"
          >
            Calculate Payout
          </button>
        </form>
      </div>

      {/* Claim History */}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">
                Claim Amount
              </th>

              <th className="p-4 text-left">
                Deductible
              </th>

              <th className="p-4 text-left">
                Payout
              </th>
            </tr>
          </thead>

          <tbody>
            {claims.map((claim) => (
              <tr
                key={claim._id}
                className="border-t"
              >
                <td className="p-4">
                  ₹{claim.claimAmount}
                </td>

                <td className="p-4">
                  ₹{claim.deductible}
                </td>

                <td className="p-4 font-semibold text-green-600">
                  ₹{claim.payout}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Claims;
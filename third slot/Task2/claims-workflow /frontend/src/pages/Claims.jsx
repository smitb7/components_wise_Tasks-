import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function Claims() {
  const [claims, setClaims] = useState([]);
  const [customers, setCustomers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [formData, setFormData] =
    useState({
      customer: "",
      title: "",
      description: "",
      amount: "",
    });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [claimRes, customerRes] =
        await Promise.all([
          api.get("/claims"),
          api.get("/customers"),
        ]);

      setClaims(claimRes.data);
      setCustomers(customerRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const createClaim = async (e) => {
    e.preventDefault();

    try {
      await api.post(
        "/claims",
        formData
      );

      setFormData({
        customer: "",
        title: "",
        description: "",
        amount: "",
      });

      fetchData();

      alert(
        "Claim Created Successfully"
      );
    } catch (error) {
      console.error(error);

      alert("Failed To Create Claim");
    }
  };

  const reviewClaim = async (id) => {
    try {
      await api.put(
        `/claims/review/${id}`
      );

      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const approveClaim = async (id) => {
    try {
      await api.put(
        `/claims/approve/${id}`
      );

      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const rejectClaim = async (id) => {
    try {
      await api.put(
        `/claims/reject/${id}`
      );

      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const getStatusColor = (
    status
  ) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      case "under_review":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Claims Workflow
      </h1>

      {/* CREATE CLAIM */}

      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-5">
          Create New Claim
        </h2>

        <form
          onSubmit={createClaim}
          className="grid md:grid-cols-2 gap-4"
        >
          <select
            name="customer"
            value={formData.customer}
            onChange={handleChange}
            required
            className="border p-3 rounded-lg"
          >
            <option value="">
              Select Customer
            </option>

            {customers.map(
              (customer) => (
                <option
                  key={customer._id}
                  value={customer._id}
                >
                  {customer.name}
                </option>
              )
            )}
          </select>

          <input
            type="number"
            name="amount"
            placeholder="Claim Amount"
            value={formData.amount}
            onChange={handleChange}
            required
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="title"
            placeholder="Claim Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="description"
            placeholder="Claim Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Create Claim
          </button>
        </form>
      </div>

      {/* CLAIM LIST */}

      {loading ? (
        <p>Loading Claims...</p>
      ) : (
        <div className="space-y-5">
          {claims.map((claim) => (
            <div
              key={claim._id}
              className="bg-white rounded-xl shadow p-6"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold">
                    {claim.title}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    {claim.description}
                  </p>

                  <p className="mt-2">
                    Customer:
                    {" "}
                    {
                      claim.customer
                        ?.name
                    }
                  </p>

                  <p>
                    Amount:
                    ₹
                    {claim.amount}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    claim.status
                  )}`}
                >
                  {claim.status}
                </span>
              </div>

              <div className="mt-5 flex gap-3">
                {claim.status ===
                  "submitted" && (
                  <button
                    onClick={() =>
                      reviewClaim(
                        claim._id
                      )
                    }
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                  >
                    Review
                  </button>
                )}

                {claim.status ===
                  "under_review" && (
                  <>
                    <button
                      onClick={() =>
                        approveClaim(
                          claim._id
                        )
                      }
                      className="bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        rejectClaim(
                          claim._id
                        )
                      }
                      className="bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}

export default Claims;
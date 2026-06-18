import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function Customers() {
  const [customers, setCustomers] =
    useState([]);

  const [selectedCustomer, setSelectedCustomer] =
    useState(null);

  const [claims, setClaims] =
    useState([]);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
    });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res =
        await api.get("/customers");

      setCustomers(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post(
        "/customers",
        formData
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
      });

      fetchCustomers();

      alert(
        "Customer Created Successfully"
      );
    } catch (error) {
      console.error(error);
    }
  };

  const viewClaimHistory = async (
    customer
  ) => {
    try {
      setSelectedCustomer(customer);

      const res = await api.get(
        `/customers/${customer._id}/claims`
      );

      setClaims(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Customers Management
      </h1>

      {/* CREATE CUSTOMER */}

      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Create Customer
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-4 gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg"
          >
            Create
          </button>
        </form>
      </div>

      {/* CUSTOMER TABLE */}

      <div className="bg-white rounded-xl shadow overflow-hidden mb-8">
        <table className="w-full">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Phone
              </th>

              <th className="p-4 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {customers.map(
              (customer) => (
                <tr
                  key={customer._id}
                  className="border-b"
                >
                  <td className="p-4">
                    {customer.name}
                  </td>

                  <td className="p-4">
                    {customer.email}
                  </td>

                  <td className="p-4">
                    {customer.phone}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        viewClaimHistory(
                          customer
                        )
                      }
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                    >
                      View Claims
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {/* CLAIM HISTORY */}

      {selectedCustomer && (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-5">
            Claim History -
            {" "}
            {selectedCustomer.name}
          </h2>

          {claims.length === 0 ? (
            <p>
              No Claims Found
            </p>
          ) : (
            <div className="space-y-4">
              {claims.map((claim) => (
                <div
                  key={claim._id}
                  className="border rounded-lg p-4"
                >
                  <h3 className="font-bold">
                    {claim.title}
                  </h3>

                  <p>
                    {
                      claim.description
                    }
                  </p>

                  <p>
                    Amount:
                    ₹
                    {claim.amount}
                  </p>

                  <p>
                    Status:
                    {" "}
                    <span className="font-semibold">
                      {
                        claim.status
                      }
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}

export default Customers;
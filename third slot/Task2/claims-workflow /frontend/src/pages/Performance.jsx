import DashboardLayout from "../layouts/DashboardLayout";

function Performance() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        System Performance
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Redis Card */}

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Redis Cache
          </h2>

          <div className="space-y-3">
            <p>
              Status:
              <span className="ml-2 text-green-600 font-semibold">
                Connected
              </span>
            </p>

            <p>
              Cached Endpoint:
              <span className="font-medium ml-2">
                /api/agents
              </span>
            </p>

            <p>
              Purpose:
              <span className="ml-2">
                Reduce database queries for
                frequently accessed agent data.
              </span>
            </p>

            <p>
              Benefit:
              <span className="ml-2">
                Faster response time and
                reduced database load.
              </span>
            </p>
          </div>
        </div>

        {/* MongoDB Sharding */}

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            MongoDB Sharding
          </h2>

          <div className="space-y-3">
            <p>
              Status:
              <span className="ml-2 text-green-600 font-semibold">
                Enabled
              </span>
            </p>

            <p>
              Shard Key:
              <span className="font-medium ml-2">
                _id (hashed)
              </span>
            </p>

            <p>
              Strategy:
              <span className="ml-2">
                Horizontal Scaling
              </span>
            </p>

            <p>
              Benefit:
              <span className="ml-2">
                Even distribution of data
                across shards.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Scaling */}

      <div className="bg-white p-6 rounded-xl shadow mt-6">
        <h2 className="text-xl font-semibold mb-4">
          Horizontal Scaling Architecture
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <div className="bg-blue-500 text-white px-6 py-4 rounded-lg">
            Client Requests
          </div>

          <div className="text-2xl">
            →
          </div>

          <div className="bg-green-500 text-white px-6 py-4 rounded-lg">
            Express API
          </div>

          <div className="text-2xl">
            →
          </div>

          <div className="bg-yellow-500 text-white px-6 py-4 rounded-lg">
            Redis Cache
          </div>

          <div className="text-2xl">
            →
          </div>

          <div className="bg-purple-500 text-white px-6 py-4 rounded-lg">
            MongoDB Shards
          </div>
        </div>
      </div>

      {/* Summary */}

      <div className="bg-white p-6 rounded-xl shadow mt-6">
        <h2 className="text-xl font-semibold mb-4">
          Implementation Summary
        </h2>

        <ul className="space-y-3">
          <li>
            ✅ Agent Status Update APIs
          </li>

          <li>
            ✅ Admin Permission Management APIs
          </li>

          <li>
            ✅ Claim Payout Calculation APIs
          </li>

          <li>
            ✅ Redis Caching Integration
          </li>

          <li>
            ✅ MongoDB Sharding Strategy
          </li>

          <li>
            ✅ Horizontal Scaling Design
          </li>
        </ul>
      </div>
    </DashboardLayout>
  );
}

export default Performance;
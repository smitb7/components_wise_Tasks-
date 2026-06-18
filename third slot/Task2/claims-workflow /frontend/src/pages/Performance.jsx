import DashboardLayout from "../layouts/DashboardLayout";

function Performance() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Performance Scaling
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-3">
            Database Clustering
          </h2>

          <p>
            MongoDB clustering is
            configured for horizontal
            scaling and high
            availability.
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-3">
            Redis Caching
          </h2>

          <p>
            Frequently accessed
            aggregation metrics are
            cached in Redis to reduce
            database load.
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-3">
            Aggregation Pipeline
          </h2>

          <p>
            Claims metrics are
            calculated using MongoDB
            aggregation framework.
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-3">
            Monitoring
          </h2>

          <p>
            Claim workflow activities
            are tracked using a custom
            logging system.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Performance;
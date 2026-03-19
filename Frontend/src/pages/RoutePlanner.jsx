import GoogleMapPlanner from "../components/GoogleMapPlanner";

function RoutePlanner() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Route Planner</h1>
      <GoogleMapPlanner />
    </section>
  );
}

export default RoutePlanner;

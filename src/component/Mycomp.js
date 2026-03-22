import { $api } from "../lib/api/client.ts";

function Mycomp() {
  // This is fully typed based on your OpenAPI schema!
  const { data, error, isPending } = $api.useQuery(
    "get",
    "/test"
  );

  if (isPending) return <div>Loading...</div>;
  if (error) return <div>Error: {JSON.stringify(error)}</div>;
  
  // Debug: log the actual data structure
  console.log("API Response:", data);
  
  return (
    <div>
      <h2>{data?.message || "No message"}</h2>
      <ul>
        {data?.dummyData && Array.isArray(data.dummyData) ? (
          data.dummyData.map(user => (
            <li key={user.id}>{user.name} - Age: {user.age}</li>
          ))
        ) : (
          <li>No data available</li>
        )}
      </ul>
    </div>
  );
}

export { Mycomp };
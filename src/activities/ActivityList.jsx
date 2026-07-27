import { deleteActivity } from "../api/activities";

export default function ActivityList({ activities, setActivities, token }) {
  const handleDelete = async (activityId) => {
    try {
      await deleteActivity(token, activityId);
      setActivities(activities.filter((a) => a.id !== activityId));
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>
          {activity.name}
          {token && (
            <button onClick={() => handleDelete(activity.id)}>Delete</button>
          )}
        </li>
      ))}
    </ul>
  );
}

import { TwitterFollowCard } from "./TwitterFolllowCard";
import "./App.css";
const users = [
  {
    userName: "elonmusk",
    name: "Elon Musk",
    isFollowing: true,
  },
  { userName: "pheralb", name: "Pedro Hernandez", isFollowing: false },
  { userName: "pepe", name: "Pepe Goteras", isFollowing: false },
];
export default function App() {
  return (
    <section className="App">
      {users.map(({ userName, name, isFollowing }) => (
        <TwitterFollowCard
          key={userName}
          userName={userName}
          isFollowing={isFollowing}
        >
          {name}
        </TwitterFollowCard>
      ))}
    </section>
  );
}


import { useState } from "react";
 
export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([
    {
      name: "Luna Moth",
      avatar: "🦋",
      time: "10 minutes ago",
      content: "I don't fit into boxes. I prefer to decorate them with glitter! ✨",
      reactions: 12,
    },
    {
      name: "Pixel Pete",
      avatar: "👾",
      time: "30 minutes ago",
      content: "Looking for fellow gamers, dreamers and wonderfully weird people!",
      reactions: 8,
    },
    {
      name: "Fern",
      avatar: "🌿",
      time: "1 hour ago",
      content: "Reminder: being different is your superpower. Never hide it. 💚",
      reactions: 19,
    },
  ]);

  function addPost() {
    if (!postText.trim()) return;

    setPosts([
      {
        name: "You",
        avatar: "😊",
        time: "Just now",
        content: postText,
        reactions: 0,
      },
      ...posts,
    ]);
    setPostText("");
    setActiveTab("Home");
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8f5ff",
      color: "#29223a",
      fontFamily: "Arial, sans-serif",
    }}>
      <header style={{
        background: "#7139a5",
        color: "white",
        padding: "22px 18px",
        textAlign: "center",
      }}>
        <h1 style={{ margin: 0, fontSize: 27 }}>🦄 WeirdosMeet</h1>
        <p style={{ marginBottom: 0, fontSize: 14 }}>
          Weird is wonderful. Find your people.
        </p>
      </header>

      <nav style={{
        display: "flex",
        justifyContent: "space-around",
        background: "white",
        padding: 12,
        position: "sticky",
        top: 0,
        borderBottom: "1px solid #eee",
      }}>
        {["Home", "Explore", "Friends", "Profile"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              border: "none",
              background: activeTab === tab ? "#7139a5" : "transparent",
              color: activeTab === tab ? "white" : "#55476b",
              padding: "9px 12px",
              borderRadius: 20,
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {tab}
          </button>
        ))}
      </nav>

      <main style={{
        maxWidth: 650,
        margin: "auto",
        padding: 16,
      }}>
        {activeTab === "Home" && (
          <>
            <h2>Welcome to your tribe! 💜</h2>
            <p style={{ color: "#746984" }}>
              A place where you can be completely yourself.
            </p>

            <section style={{
              background: "white",
              padding: 16,
              borderRadius: 16,
              marginBottom: 20,
              boxShadow: "0 2px 10px #ddd5eb",
            }}>
              <h3 style={{ marginTop: 0 }}>Share something weird!</h3>
              <textarea
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                placeholder="What's happening in your wonderfully weird world?"
                style={{
                  width: "100%",
                  minHeight: 90,
                  padding: 12,
                  border: "1px solid #ddd",
                  borderRadius: 10,
                  boxSizing: "border-box",
                  fontSize: 15,
                }}
              />
              <button
                onClick={addPost}
                style={{
                  background: "#7139a5",
                  color: "white",
                  border: "none",
                  padding: "11px 22px",
                  borderRadius: 22,
                  marginTop: 10,
                  fontWeight: "bold",
                }}
              >
                Share post
              </button>
            </section>

            {posts.map((post, index) => (
              <article key={index} style={{
                background: "white",
                padding: 17,
                borderRadius: 16,
                marginBottom: 15,
                boxShadow: "0 2px 10px #ddd5eb",
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}>
                  <span style={{ fontSize: 32 }}>{post.avatar}</span>
                  <div>
                    <strong>{post.name}</strong>
                    <div style={{ color: "#998da8", fontSize: 12 }}>
                      {post.time}
                    </div>
                  </div>
                </div>

                <p style={{ lineHeight: 1.6 }}>{post.content}</p>

                <div style={{
                  borderTop: "1px solid #eee",
                  paddingTop: 12,
                  color: "#7139a5",
                }}>
                  💜 {post.reactions} reactions
                </div>
              </article>
            ))}
          </>
        )}

        {activeTab === "Explore" && (
          <section>
            <h2>Discover your people 🔎</h2>
            <p>Find wonderful people who celebrate being different.</p>
            <div style={{ background: "white", padding: 18, borderRadius: 15 }}>
              🦋 Luna Moth
              <p>Art lover and night owl</p>
              👾 Pixel Pete
              <p>Gamer and technology enthusiast</p>
              🌿 Fern
              <p>Nature lover and dreamer</p>
            </div>
          </section>
        )}

        {activeTab === "Friends" && (
          <section>
            <h2>Your kindred spirits 💜</h2>
            <p>Your friends and friend requests will appear here.</p>
          </section>
        )}

        {activeTab === "Profile" && (
          <section>
            <h2>Your profile 😊</h2>
            <p>Welcome, wonderful weirdo!</p>
            <p>Your story deserves to be seen.</p>
          </section>
        )}
      </main>

      <footer style={{
        textAlign: "center",
        padding: 20,
        color: "#8b7c9e",
        fontSize: 12,
      }}>
        Weird is wonderful. Be yourself. 💜
      </footer>
    </div>
  );
}

  

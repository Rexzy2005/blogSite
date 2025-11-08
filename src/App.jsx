import Button from "./components/Button";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import NavBar from "./components/NavBar";
import PostCard from "./components/PostCard";
import RecentBlogPosts from "./components/RecentBlogPosts";

const App = () => {
  return (
    <div className="p-4">
      <NavBar />
      <HeroSection />
      <RecentBlogPosts />
      <div className="flex justify-center align-center mb-10 mt-10">
        <Button bg="bg-black" color="white" text="Loading more..." />
      </div>
      <Footer />
    </div>
  );
};

export default App;

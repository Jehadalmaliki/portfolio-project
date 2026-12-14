import { SplitScreenOverride } from "./SplitScreenOverride/SplitScreenOverride";
import { About } from "../About";
import SectionTabs from "./SectionTabs";
import ConsolePanel from "./ConsolePanel";
import CursorGlow from "./CursorGlow";
import TopBar from "./TopBar";
import "./home-scroll.css";
export const Home = () => {
    return (
        <div className="homePage">
          <TopBar />
          <SectionTabs />
          <ConsolePanel />
          <CursorGlow />
          <div className="heroClip" id="top">
            <SplitScreenOverride />
          </div>
          <About embedded />
      </div>
    );
  };
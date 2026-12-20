import * as React from "react";
import { motion } from "framer-motion";
import './SplitScreenOverride.styles.css'
import SplitScreen from "../../../SplitScreen/SplitScreen";
import { ErrorBoundary } from "../../../SplitScreen/ErrorBoundary";
import ProjectStack from "../ProjectStack";
import BugHunt from "../BugHunt";
import FerrisWheel from "../FerrisWheel";
import Title from "../Title";
import HText from "../HeadlineText";
import Content from "../Content";
import Contact from "../ContactMe";
import ContactTRL from "../ContactMeTRL";
import SubTite from "../SubTitle";
import { useT } from "../../../../i18n";

export function SplitScreenOverride() {
  const t = useT();
  const [isSmallScreen, setIsSmallScreen] = React.useState(false);

  React.useEffect(() => {
    function handleResize() {
      setIsSmallScreen(window.innerWidth < 768);
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <ErrorBoundary>
      {isSmallScreen ? (
        <SplitScreen
          direction="column"
          left={
            <motion.div
              style={{ background:'var(--c-bg)'}}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1, x: 0 }}
              className="leftPane heroIntro"
            >
              <p className="heroKicker">{t.hero.kicker}</p>
              <HText />
              <Title />
              <Content />
              <SubTite/>
              <ContactTRL/>
              <FerrisWheel />
            </motion.div>
          }
          right={
            <motion.div
              style={{ opacity: 0,background:'var(--c-accent)'}}
              animate={{ opacity: 1 }}
              className="rightPane"
            >
               
               <ProjectStack />
            </motion.div>
          }
        />
      ) : (
        <SplitScreen
          direction="row"
          left={
            <motion.div
          
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className= "leftPane"
            >
              <ProjectStack />
            </motion.div>
          }
          right={
            <motion.div
              style={{ opacity: 0 }}
              initial={{ x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="heroIntro"
            >
              <p className="heroKicker">{t.hero.kicker}</p>
              <HText />
              <Title />
              <Content />
              <SubTite/>
              <BugHunt />
              <Contact/>
           
              <FerrisWheel />
            </motion.div>
          }
        />
      )}
    </ErrorBoundary>
  );
}

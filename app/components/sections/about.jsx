import YellowTiles from "./yellowTiles.jsx";
import AboutImages from "./aboutImages.jsx";

export default function About() {
  return (
    // <div id="about" className="overflow-clip flex w-full items-center min-h-screen bg-[#FBF2D8]">
    <div id="about" className="relative overflow-clip flex flex-row w-full justify-center items-center min-h-screen bg-[url(/background/postHero.png)] bg-cover">
      
      {/*left, text box start*/}
        <div
        id="blue-outline"
        className="p-2 shadow-[0_5px_5px_rgba(0,0,0,0.50)] m-20 h-150 w-100 md:ml-20 md:w-120 bg-[#fde3b3] z-30"
        > 
          <div id="yellow-container" className="justify-center flex flex-col gap-2 p-5 shadow-[0_5px_5px_rgba(0,0,0,0.50)] h-150 w-100 md:w-120  bg-[#e78392] z-999">
            <h1 className="font-pixel text-4xl text-white pb-4">ABOUT</h1>
            <p className="text-xs md:text-base text-white">

              <b>The WiCS: Wired Dev Project</b> is a student-led initiative at UIC designed to bridge the gap between classroom theory and real-world software engineering. While CS courses teach you the logic, we provide the environment to actually build, break, and deploy something from scratch.

              <br/>
              <br/>
              Over the course of a semester, you’ll join a team of <b>15–25 members</b> to build and deploy a real-world collaborative project.
              
              Our Dev Co-leads organize weekly sessions that cover the full development lifecycle—from <b>Figma</b> designs and <b>Git version control</b> to modern <b>web frameworks</b> and final deployment. If you want to add a solid project to your resume and experience a real team sprint, this is the place for you.
              
              <br/>
              <br/>
              <b>Why Join? </b>
              
              If you’ve ever struggled to start a side project on your own, this is the place for you. You’ll leave the semester with a shippable project for your resume, experience working in a team sprint, and a community of developers who have your back.
            </p>
          </div>
        </div>
      {/*text box end*/}

      {/*right, carousel start*/}
      <div className="">
        <div className="items-center justify-center ">
          <AboutImages/>
        </div>
        {/*
        <div
          id="tile-background"
          className="hidden max-h-screen overflow-hidden md:grid md:grid-cols-3 gap-5"
        >
          <YellowTiles />
          <YellowTiles />
          <YellowTiles />
          <YellowTiles />
          <YellowTiles />
          <YellowTiles />
          <YellowTiles />
          <YellowTiles />
          <YellowTiles />
        </div> */}
      </div>
      {/*carousel end*/}
     
    </div>
  );
}

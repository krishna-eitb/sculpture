import ScrollAnimation from "./ScrollAnimation";


export default function Hero() {
  return (
    <div className="dsMain">
    <div className="dsMainCon">
      <div className="dsTextContentCon">
        <h1>{"Melbourne's"} <br></br>
            expert commercial <br></br>
            and litigation lawyers</h1>
        <h5>Get the results you want</h5>
      </div>
      <div className="dsModelCon">
        {/* <MouseAnimation/> */}
        <ScrollAnimation/>
      </div>
      {/* <div className="dsGlitchCon">
        <GlitchAnimation/>
      </div> */}
    </div>
    </div>
  );
}

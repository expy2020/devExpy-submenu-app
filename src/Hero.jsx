const Hero = () => {
  return (
    
    <div className="hero-container">
      <div className="hero-center" >
        <div className="hero-content">
          <h1>
            Discover Everything in{" "}
            <span className="hero-span">One Market</span>
          </h1>
          <p>
            From daily essentials to premium goods, Expy connects you with
            what you need — faster, smarter, and easier.
          </p>
          <div className="btn-container">
            <button className="btn btn-hipster">
              Explore Now
            </button>
            {/* <button  className="btn btn-hipster">
              Learn More
            </button> */}
          </div>
        </div>

        <div >
          <img
            src="https://img.freepik.com/free-vector/online-shopping-concept-illustration_114360-1084.jpg"
            alt="Big Market Illustration"
          />
        </div>
      </div>
    </div>
  );
}
export default Hero
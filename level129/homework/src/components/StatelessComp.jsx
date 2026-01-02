function Styled() {
  const container = {
    position: "relative",
    height: "450px",
    width: "290px",
    borderRadius: "10px",
    overflow: "hidden",
  };

  const bgStyle = {
    position: "absolute",
    inset: 0,
    backgroundImage:
      'url("https://images.pexels.com/photos/30724047/pexels-photo-30724047.png?cs=srgb&dl=pexels-ali-2149648149-30724047.jpg&fm=jpg")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(0.8px)",
    transform: "scale(1.1)",
  };

  const h1Style = {
    position: "relative",
    zIndex: 1,
    color: "#7B126F",
    textAlign: "center",
    paddingTop: "200px",
    fontSize: "40px",
    textShadow: "2px 2px 4px #000",
  };

  return (
    <div style={container}>
      <div style={bgStyle}></div>
      <h1 style={h1Style}>Tbilisi</h1>
    </div>
  );
}

export default Styled;
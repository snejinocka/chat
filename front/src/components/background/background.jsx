const BackGround = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        overflow: "hidden",
        zIndex: "-1",
      }}
    >
      <video
        src="/pictures/fon.mp4"
        loop
        autoPlay
        muted
        style={{ objectFit: "cover", objectPosition: "center" }}
      ></video>
    </div>
  )
}

export default BackGround

import CameraRig from "./CameraRig.jsx";
import Lights from "./Lights.jsx";
import CenterDetails from "../room/CenterDetails.jsx";
import DeskArea from "../room/DeskArea.jsx";
import RoomShell from "../room/RoomShell.jsx";
import TVArea from "../room/TVArea.jsx";
import VietnameseCorner from "../room/VietnameseCorner.jsx";
import WallDecor from "../room/WallDecor.jsx";

export default function Experience() {
  return (
    <>
      <color attach="background" args={["#202938"]} />
      <CameraRig />
      <Lights />
      <RoomShell />
      <TVArea />
      <DeskArea />
      <VietnameseCorner />
      <WallDecor />
      <CenterDetails />
    </>
  );
}

import PAGES from "../data/data.json";

export default function Main() {
  let heroImg = PAGES[0].img;
  return (
    <main id="main">
      <div id="content">
        <h1 className="slogan blue">We're A&I Forum Team</h1>
      </div>
      <div id="imgContent">
        <ul className="subDescription">
          <li>Accountability</li>
          <li>Professional</li>
          <li>Passion</li>
        </ul>
        <div className="imgContainer">
          <img src={heroImg} />
        </div>
      </div>
    </main>
  );
}

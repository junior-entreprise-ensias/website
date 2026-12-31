"use client";
import BlurFade from "@/app/magicui/ui/blur-fade";
import { teamData } from "../../data/teamData";
import { TeamItem } from "../../types/team";
import TeamItemCard from "./TeamItemCard";
import Slider from "react-slick";
import { Component } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const consultants = teamData.filter((item) => item.position === "Consultant");
const staff = teamData.filter((item) => item.position !== "Consultant");

const AUTO_SPEED = 3000;
const CLICK_SPEED = 500;

interface ArrowProps {
  direction: "left" | "right";
  onPress: (move?: () => void) => void;
  onClick?: () => void; // added by react-slick
}

const Arrow = ({ direction, onPress, onClick }: ArrowProps) => (
  <button
    type="button"
    aria-label={direction === "left" ? "Previous members" : "Next members"}
    onClick={() => onPress(onClick)}
    className={`absolute top-[180px] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cinnabar-600 text-white shadow-md hover:bg-cinnabar-500 ${
      direction === "left" ? "left-2 md:left-6" : "right-2 md:right-6"
    }`}
  >
    {direction === "left" ? <FaChevronLeft /> : <FaChevronRight />}
  </button>
);

class TeamSlider extends Component<{ members: TeamItem[] }, { speed: number }> {
  state = { speed: AUTO_SPEED };

  // Arrow clicks move quickly; the automatic movement keeps its slow speed.
  handleArrow = (move?: () => void) =>
    this.setState({ speed: CLICK_SPEED }, move);

  render() {
    const { members } = this.props;
    // The slider only moves if there are more members than visible cards.
    const show = (cards: number) =>
      Math.max(1, Math.min(cards, members.length - 1));
    const settings = {
      dots: true,
      infinite: true,
      slidesToShow: show(5),
      slidesToScroll: 1,
      arrows: true,
      prevArrow: <Arrow direction="left" onPress={this.handleArrow} />,
      nextArrow: <Arrow direction="right" onPress={this.handleArrow} />,
      waitForAnimate: false, // let the arrows work while the slider is moving
      afterChange: () => this.setState({ speed: AUTO_SPEED }),
      autoplay: true,
      swipe: true,
      speed: this.state.speed,
      autoplaySpeed: 3100, // slightly longer than AUTO_SPEED, so each move can finish
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: show(4),
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: show(3),
          },
        },
        {
          breakpoint: 500,
          settings: {
            slidesToShow: 1,
          },
        },
      ],
    };
    return (
      <div className="relative w-full overflow-hidden">
        <Slider {...settings}>
          {members.map((item) => (
            <TeamItemCard key={item.name} item={item} />
          ))}
        </Slider>
        <div className="pointer-events-none absolute inset-y-0 left-[0] hidden sm:block w-1/5 md:w-1/4 bg-gradient-to-r from-white dark:from-background"></div>
        <div className="pointer-events-none absolute inset-y-0 right-[0] hidden sm:block w-1/5 md:w-1/4 bg-gradient-to-l from-white dark:from-background"></div>
      </div>
    );
  }
}

const Team = () => (
  <div id="team">
    <div className="mx-auto px-0 py-20">
      <span className="opacity-0">.</span>
      <BlurFade inView={true}>
        <div className="section-title relative text-center px-5 pb-5 mb-10">
          <h5 className="text-xl md:text-2xl font-medium text-cinnabar-800 uppercase mb-2">
            Our Team
          </h5>
          <h1 className="text-2xl md:text-4xl mb-0">
            Meet the Team Behind the Magic
          </h1>
        </div>
        <TeamSlider members={staff} />
      </BlurFade>
      {consultants.length > 0 && (
        <BlurFade inView={true}>
          <h2 className="text-xl md:text-2xl font-medium text-cinnabar-800 uppercase text-center px-5 mt-16 mb-10">
            Our Consultants
          </h2>
          <TeamSlider members={consultants} />
        </BlurFade>
      )}
    </div>
  </div>
);

export default Team;

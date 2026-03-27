import React, { useState } from "react";
import DownImg from "../../../public/Icons/down.png";
import StudentImg1 from "../../../public/Images/Students/student-09.webp";
import StudentImg2 from "../../../public/Images/Students/student-10.webp";
import StudentImg3 from "../../../public/Images/Students/student-11.webp";
import StudentImg4 from "../../../public/Images/Students/student-12.webp";

function FooterSection() {
  const [dropdown, setDropdown] = useState(null);

  const classList = [
    "Class I",
    "Class II",
    "Class III",
    "Class IV",
    "Class V",
    "Class VI",
    "Class VII",
    "Class VIII",
    "Class IX",
    "Class X",
    "Class XI",
    "Class XII",
  ];

  const dateList = [
    "Today",
    "This Week",
    "Last Week",
    "This Month",
    "Last Month",
  ];
  const subjectList = [
    { id: 1, subject: "Maths", progress: 30, color: "blue" },
    { id: 2, subject: "English", progress: 50, color: "amber" },
    { id: 3, subject: "Nepali", progress: 45, color: "cyan" },
    { id: 4, subject: "Science", progress: 40, color: "green" },
    { id: 5, subject: "Grammar", progress: 80, color: "red" },
    { id: 6, subject: "Account", progress: 77, color: "cyan" },
    { id: 7, subject: "History", progress: 36, color: "blue" },
    { id: 8, subject: "Social Studies", progress: 80, color: "yellow" },
  ];

  const todoList = [1, 2, 3, 4, 5];

  return (
    <section
      id="footer-section"
      className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-6"
    >
      <div className="bg-[var(--bg-section)] text-[var(--text-primary)] shadow-sm rounded-xl border-2 border-[var(--border-color)] px-4 py-4">
        <div className="flex items-center justify-between py-3 border-b border-[var(--border-color)] mb-6">
          <h3 className="text-xl tracking-wide font-semibold">Top Subjects</h3>
          <DropdownBtn
            dataList={classList}
            dropdown={dropdown}
            setDropdown={setDropdown}
            id={"class"}
          />
        </div>
        <ul className="border-2 border-[var(--border-color)] rounded-md bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm overflow-hidden">
          {subjectList.map((item) => (
            <li
              key={item.id}
              className="h-14 border-b-2 border-[var(--border-color)] hover:bg-[var(--hover-bg)]"
            >
              <div className="flex items-center justify-between h-full w-full p-2">
                <p className="w-1/5">{item.subject}</p>
                <div className="w-3/5 h-1.5 rounded-full overflow-hidden bg-gray-400">
                  <div
                    className={`h-full rounded-full bg-${item.color}-500`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {/* second col */}
      <div className="bg-[var(--bg-section)] text-[var(--text-primary)] shadow-sm rounded-xl px-4 py-4 border-2 border-[var(--border-color)]">
        <div className="flex items-center justify-between py-3 border-b-2 border-[var(--border-color)] mb-6">
          <h3 className="text-lg tracking-wide font-semibold">
            Student Activity
          </h3>
          <DropdownBtn
            dataList={dateList}
            dropdown={dropdown}
            setDropdown={setDropdown}
            id={"activity"}
          />
        </div>
        {/* Card 1 */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm rounded-lg p-2 md:p-4 mb-5 flex gap-2 md:gap-4 items-center">
          <img
            src={StudentImg1}
            alt="Image"
            className="h-10 w-10 md:h-15 md:w-15 rounded-md object-contain"
          />
          <div>
            <h4 className="md:text-lg md:tracking-wide font-semibold mb-1">
              1st Place in "Chess"
            </h4>
            <p className="text-xs md:text-sm">
              This event took place in our school.
            </p>
          </div>
        </div>
        {/* Card 2 */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm rounded-lg p-2 md:p-4 mb-5 flex gap-4 items-center">
          <img
            src={StudentImg2}
            alt="Image"
            className="h-10 w-10 md:h-15 md:w-15 rounded-md object-contain"
          />
          <div>
            <h4 className="md:text-lg md:tracking-wide font-semibold mb-1">
              Participated in "Carrom"
            </h4>
            <p className="text-xs md:text-sm">
              Justin Lee participated in "Carrom".
            </p>
          </div>
        </div>
        {/* Card 3 */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm rounded-lg p-2 md:p-4 mb-5 flex gap-4 items-center">
          <img
            src={StudentImg3}
            alt="Image"
            className="h-10 w-10 md:h-15 md:w-15 rounded-md object-contain"
          />
          <div>
            <h4 className="md:text-lg md:tracking-wide font-semibold mb-1">
              1st place in "100M"
            </h4>
            <p className="text-xs md:text-sm">
              This event took place in our school.
            </p>
          </div>
        </div>
        {/* Card 4 */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm rounded-lg p-2 md:p-4 mb-5 flex gap-4 items-center">
          <img
            src={StudentImg4}
            alt="Image"
            className="h-10 w-10 md:h-15 md:w-15 rounded-md object-contain"
          />
          <div>
            <h4 className="md:text-lg md:tracking-wide font-semibold mb-1">
              International conference
            </h4>
            <p className="text-xs md:text-sm">
              We attended international conference.
            </p>
          </div>
        </div>
      </div>
      {/* third col */}
      <div className="bg-[var(--bg-section)] text-[var(--text-primary)] border-2 border-[var(--border-color)] shadow-sm rounded-xl px-4 py-4">
        <div className="flex items-center justify-between py-3 border-b-2 border-[var(--border-color)] mb-6">
          <h3 className="text-lg tracking-wide font-semibold">To-Do List</h3>
          <DropdownBtn
            dataList={dateList}
            dropdown={dropdown}
            setDropdown={setDropdown}
            id={"to-do"}
          />
        </div>
        <ul>
          {todoList.map((item) => (
          <li key={item} className="px-3 py-3 mb-4 bg-[var(--bg-main)] text-[var(--text-secondary)] rounded-md shadow-sm relative h-24 md:h-20">
            <div className="flex gap-4 items-center">
              <input
                type="checkbox"
                className="outline-none border rounded-sm h-4 w-4 cursor-pointer"
              />

              <div className="flex flex-col justify-center">
                <h4 className="text-md md:text-lg font-semibold mb-1">Send Reminder to Student</h4>
                <p className="text-xs md:text-md ">01:00 pm</p>
              </div>
            </div>
              <div className="absolute bottom-2 md:right-2 h-fit w-fit p-1 text-[0.6rem] md:text-[0.8rem] text-[var(--text-primary)] rounded-sm bg-[var(--status-success)] flex items-center justify-center">
                Completed
              </div>
          </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default FooterSection;

function DropdownBtn({ dataList, dropdown, setDropdown, id }) {
  const [selectedItem, setSelectedItem] = useState(dataList[0]);
  const handleToggle = (data) => {
    setSelectedItem(data);
    setDropdown(false);
  };
  return (
    <div className="relative">
      <button
        onClick={() => setDropdown((prev) => (prev === id ? null : id))}
        className="bg-[var(--btn-bg)] cursor-pinter hover:bg-[var(--btn-hover)] text-[var(--btn-text)] h-11 w-32 tracking-wide px-2 flex items-center gap-4 relative group rounded-md border-2 border-[var(--border-color)]"
      >
        {selectedItem}
        <img
          src={DownImg}
          alt="Icon"
          className="invert absolute right-2 top-1/2 -translate-y-1/2 h-5 w-5 transition-transform duration-300 ease-in-out group-over:rotate-180"
        />
      </button>
      {dropdown === id && (
        <ul className="absolute right-0 top-full mt-1 w-32 h-fit shadow-md z-20 text-[var(--text-primary)]">
          {dataList.map((item, index) => (
            <li
              key={index}
              onClick={() => handleToggle(item)}
              className="px-4 py-2 bg-[var(--bg-menu)] hover:hover:bg-[var(--hover-bg)] cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

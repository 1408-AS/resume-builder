"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateDocument } from "../../lib/docx";
import { Download, ChevronLeft, Plus, X } from "lucide-react";

export default function BuilderPage() {
  const router = useRouter();
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    location: "",
    email: "",
    linkedin: "",
    phone: "",
  });
  const [summary, setSummary] = useState("");
  const [education, setEducation] = useState([
    { degree: "", school: "", year: "", score: "" },
  ]);
  const [skills, setSkills] = useState([{ category: "", items: "" }]);
  const [projects, setProjects] = useState([{ name: "", pointsText: "" }]);
  const [achievementsText, setAchievementsText] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  const handleDownload = async () => {
    setIsExporting(true);
    const formattedProjects = projects.map((p) => ({
      name: p.name,
      points: p.pointsText.split("\n").filter((line) => line.trim() !== ""),
    }));
    const formattedAchievements = achievementsText
      .split("\n")
      .filter((line) => line.trim() !== "");
    const data = {
      personalInfo,
      summary,
      education,
      skills,
      projects: formattedProjects,
      achievements: formattedAchievements,
    };

    await generateDocument(data);
    setTimeout(() => router.push("/"), 1000);
  };

  const inputClass =
    "w-full p-3 bg-white border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-900 placeholder:text-slate-400 text-sm";
  const labelClass =
    "text-xs font-bold text-slate-500 uppercase tracking-wide mb-2 block";

  return (
    <div className="h-screen flex flex-col xl:flex-row overflow-hidden font-sans bg-slate-100">
      <div className="w-full xl:w-[55%] h-full overflow-y-auto flex justify-center py-10 px-4 custom-scrollbar relative border-r border-slate-200">
        <button
          onClick={() => router.push("/")}
          className="absolute top-4 left-4 p-2 bg-white shadow-sm border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium">
          <ChevronLeft size={16} /> Back
        </button>

        <div className="bg-white paper-shadow w-[210mm] min-h-[297mm] h-fit p-[20mm] text-black font-sans box-border text-[11pt] leading-snug shrink-0">
          <div className="text-center mb-5">
            <h1 className="text-2xl font-bold uppercase tracking-wide mb-1 text-slate-900">
              {personalInfo.name || "NAME"}
            </h1>
            <p className="text-[10pt] text-slate-700">
              {personalInfo.location || "Location"} |{" "}
              {personalInfo.email || "Email"} |{" "}
              {personalInfo.linkedin || "LinkedIn"} |{" "}
              {personalInfo.phone || "Phone"}
            </p>
          </div>
          {summary && (
            <div className="mb-4">
              <h2 className="font-bold border-b-2 border-slate-800 uppercase mb-1 pb-0.5 text-slate-900 text-sm">
                Summary
              </h2>
              <p className="text-justify text-slate-800">{summary}</p>
            </div>
          )}
          {education.some((e) => e.degree || e.school) && (
            <div className="mb-4">
              <h2 className="font-bold border-b-2 border-slate-800 uppercase mb-1 pb-0.5 text-slate-900 text-sm">
                Education
              </h2>
              {education.map((edu, idx) =>
                edu.degree || edu.school ? (
                  <div key={idx} className="mb-2 text-slate-800">
                    <div className="font-bold text-slate-900">{edu.degree}</div>
                    <div className="flex justify-between">
                      <span>{edu.school}</span>
                      <span>
                        {edu.year ? `(${edu.year})` : ""}{" "}
                        {edu.score ? `| ${edu.score}` : ""}
                      </span>
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          )}
          {skills.some((s) => s.category || s.items) && (
            <div className="mb-4">
              <h2 className="font-bold border-b-2 border-slate-800 uppercase mb-1 pb-0.5 text-slate-900 text-sm">
                Technical Skills
              </h2>
              <div className="flex flex-col gap-1 text-slate-800">
                {skills.map((skill, idx) =>
                  skill.category || skill.items ? (
                    <div key={idx}>
                      <span className="font-bold text-slate-900">
                        {skill.category ? `${skill.category}: ` : ""}
                      </span>{" "}
                      {skill.items}
                    </div>
                  ) : null,
                )}
              </div>
            </div>
          )}
          {projects.some((p) => p.name || p.pointsText) && (
            <div className="mb-4">
              <h2 className="font-bold border-b-2 border-slate-800 uppercase mb-1 pb-0.5 text-slate-900 text-sm">
                Projects
              </h2>
              {projects.map((proj, idx) =>
                proj.name || proj.pointsText ? (
                  <div key={idx} className="mb-3 text-slate-800">
                    <div className="font-bold text-slate-900">{proj.name}</div>
                    <ul className="list-disc list-inside ml-2 mt-1 flex flex-col gap-1">
                      {proj.pointsText
                        .split("\n")
                        .filter((p) => p.trim() !== "")
                        .map((point, pIdx) => (
                          <li key={pIdx} className="text-justify">
                            {point}
                          </li>
                        ))}
                    </ul>
                  </div>
                ) : null,
              )}
            </div>
          )}
          {achievementsText.trim() && (
            <div>
              <h2 className="font-bold border-b-2 border-slate-800 uppercase mb-1 pb-0.5 text-slate-900 text-sm">
                Achievements
              </h2>
              <ul className="list-disc list-inside ml-2 flex flex-col gap-1 text-slate-800">
                {achievementsText
                  .split("\n")
                  .filter((a) => a.trim() !== "")
                  .map((ach, idx) => (
                    <li key={idx}>{ach}</li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="w-full xl:w-[45%] bg-slate-50 z-10 h-full overflow-y-auto p-6 lg:p-8 custom-scrollbar">
        <div className="flex justify-between items-center mb-8 sticky top-[-1.5rem] bg-slate-50/95 backdrop-blur-sm py-4 border-b border-slate-200 z-20">
          <h2 className="text-xl font-bold text-slate-900">Data Entry</h2>
          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-70">
            {isExporting ? (
              "Compiling..."
            ) : (
              <>
                <Download size={16} /> Export DOCX
              </>
            )}
          </button>
        </div>

        <div className="space-y-8 max-w-xl mx-auto pb-12">
          <section>
            <span className={labelClass}>Personal Details</span>
            <div className="space-y-3">
              <input
                className={inputClass}
                placeholder="Full Name"
                value={personalInfo.name}
                onChange={(e) =>
                  setPersonalInfo({ ...personalInfo, name: e.target.value })
                }
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  className={inputClass}
                  placeholder="Location"
                  value={personalInfo.location}
                  onChange={(e) =>
                    setPersonalInfo({
                      ...personalInfo,
                      location: e.target.value,
                    })
                  }
                />
                <input
                  className={inputClass}
                  placeholder="Phone"
                  value={personalInfo.phone}
                  onChange={(e) =>
                    setPersonalInfo({ ...personalInfo, phone: e.target.value })
                  }
                />
              </div>
              <input
                className={inputClass}
                placeholder="Email"
                value={personalInfo.email}
                onChange={(e) =>
                  setPersonalInfo({ ...personalInfo, email: e.target.value })
                }
              />
              <input
                className={inputClass}
                placeholder="LinkedIn URL"
                value={personalInfo.linkedin}
                onChange={(e) =>
                  setPersonalInfo({ ...personalInfo, linkedin: e.target.value })
                }
              />
            </div>
          </section>

          <section>
            <span className={labelClass}>Summary</span>
            <textarea
              className={`${inputClass} h-24 resize-none`}
              placeholder="Professional summary..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </section>

          <section>
            <span className={labelClass}>Education</span>
            <div className="space-y-3">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-lg border border-slate-200 relative">
                  <div className="space-y-3">
                    <input
                      className="w-full text-sm font-semibold outline-none placeholder:text-slate-400"
                      placeholder="Degree"
                      value={edu.degree}
                      onChange={(e) => {
                        const newEdu = [...education];
                        newEdu[idx].degree = e.target.value;
                        setEducation(newEdu);
                      }}
                    />
                    <input
                      className="w-full text-sm outline-none placeholder:text-slate-400"
                      placeholder="Institution"
                      value={edu.school}
                      onChange={(e) => {
                        const newEdu = [...education];
                        newEdu[idx].school = e.target.value;
                        setEducation(newEdu);
                      }}
                    />
                    <div className="flex gap-3 pt-2 border-t border-slate-100">
                      <input
                        className="w-1/2 text-sm outline-none placeholder:text-slate-400"
                        placeholder="Timeline"
                        value={edu.year}
                        onChange={(e) => {
                          const newEdu = [...education];
                          newEdu[idx].year = e.target.value;
                          setEducation(newEdu);
                        }}
                      />
                      <input
                        className="w-1/2 text-sm outline-none placeholder:text-slate-400"
                        placeholder="Score"
                        value={edu.score}
                        onChange={(e) => {
                          const newEdu = [...education];
                          newEdu[idx].score = e.target.value;
                          setEducation(newEdu);
                        }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setEducation(education.filter((_, i) => i !== idx))
                    }
                    className="absolute top-4 right-4 text-slate-400 hover:text-rose-500">
                    <X size={16} />
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  setEducation([
                    ...education,
                    { degree: "", school: "", year: "", score: "" },
                  ])
                }
                className="w-full py-3 bg-white border border-slate-200 rounded-lg text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors flex justify-center items-center gap-1">
                <Plus size={16} /> Add Education
              </button>
            </div>
          </section>

          <section>
            <span className={labelClass}>Technical Skills</span>
            <div className="space-y-3">
              {skills.map((skill, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-lg border border-slate-200 relative">
                  <input
                    className="w-full text-sm font-semibold outline-none placeholder:text-slate-400 mb-2"
                    placeholder="Category (e.g. Frontend)"
                    value={skill.category}
                    onChange={(e) => {
                      const newSkills = [...skills];
                      newSkills[idx].category = e.target.value;
                      setSkills(newSkills);
                    }}
                  />
                  <input
                    className="w-full text-sm outline-none placeholder:text-slate-400"
                    placeholder="Skills (comma separated)"
                    value={skill.items}
                    onChange={(e) => {
                      const newSkills = [...skills];
                      newSkills[idx].items = e.target.value;
                      setSkills(newSkills);
                    }}
                  />
                  <button
                    onClick={() =>
                      setSkills(skills.filter((_, i) => i !== idx))
                    }
                    className="absolute top-4 right-4 text-slate-400 hover:text-rose-500">
                    <X size={16} />
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  setSkills([...skills, { category: "", items: "" }])
                }
                className="w-full py-3 bg-white border border-slate-200 rounded-lg text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors flex justify-center items-center gap-1">
                <Plus size={16} /> Add Skill
              </button>
            </div>
          </section>

          <section>
            <span className={labelClass}>Projects</span>
            <div className="space-y-3">
              {projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-lg border border-slate-200 relative">
                  <input
                    className="w-full text-sm font-semibold outline-none placeholder:text-slate-400 mb-3"
                    placeholder="Project Title"
                    value={proj.name}
                    onChange={(e) => {
                      const newProj = [...projects];
                      newProj[idx].name = e.target.value;
                      setProjects(newProj);
                    }}
                  />
                  <textarea
                    className="w-full h-24 text-sm outline-none placeholder:text-slate-400 resize-none"
                    placeholder="Bullet points (press Enter for new line)..."
                    value={proj.pointsText}
                    onChange={(e) => {
                      const newProj = [...projects];
                      newProj[idx].pointsText = e.target.value;
                      setProjects(newProj);
                    }}
                  />
                  <button
                    onClick={() =>
                      setProjects(projects.filter((_, i) => i !== idx))
                    }
                    className="absolute top-4 right-4 text-slate-400 hover:text-rose-500">
                    <X size={16} />
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  setProjects([...projects, { name: "", pointsText: "" }])
                }
                className="w-full py-3 bg-white border border-slate-200 rounded-lg text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors flex justify-center items-center gap-1">
                <Plus size={16} /> Add Project
              </button>
            </div>
          </section>

          <section>
            <span className={labelClass}>Achievements</span>
            <textarea
              className={`${inputClass} h-32 resize-none`}
              placeholder="Bullet points (press Enter for new line)..."
              value={achievementsText}
              onChange={(e) => setAchievementsText(e.target.value)}
            />
          </section>
        </div>
      </div>
    </div>
  );
}

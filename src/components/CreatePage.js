import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function CreatePage() {
  const navigate = useNavigate();
  const API_URL = "https://6915405584e8bd126af93985.mockapi.io/students";

  const nameRef = useRef(null);
  const majorRef = useRef(null);
  const scoreRef = useRef(null);
  const yearRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    major: "",
    score: "",
    year: "",
  });

  const updateField = (key, value) =>
    setForm((p) => ({ ...p, [key]: value }));

  const validate = () => {
    if (!form.name) {
      alert("이름을 입력하세요.");
      nameRef.current.focus();
      return false;
    }
    if (!form.major) {
      alert("전공을 입력하세요.");
      majorRef.current.focus();
      return false;
    }

    const score = Number(form.score);
    if (score < 0 || score > 100) {
      alert("점수는 0~100 사이여야 합니다.");
      scoreRef.current.focus();
      return false;
    }

    if (!form.year) {
      alert("학년을 입력하세요.");
      yearRef.current.focus();
      return false;
    }

    return true;
  };

  const submit = async () => {
    if (!validate()) return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        score: Number(form.score),
        year: Number(form.year),
      }),
    });

    navigate("/list");
  };

  return (
    <div className="container mt-4">
      <h3>학생 추가</h3>

      <input
        className="form-control mt-2"
        placeholder="이름"
        ref={nameRef}
        onChange={(e) => updateField("name", e.target.value)}
      />

      <input
        className="form-control mt-2"
        placeholder="전공"
        ref={majorRef}
        onChange={(e) => updateField("major", e.target.value)}
      />

      <input
        className="form-control mt-2"
        placeholder="점수"
        type="number"
        ref={scoreRef}
        onChange={(e) => updateField("score", e.target.value)}
      />

      <input
        className="form-control mt-2"
        placeholder="학년"
        type="number"
        ref={yearRef}
        onChange={(e) => updateField("year", e.target.value)}
      />

      <button className="btn btn-primary mt-3" onClick={submit}>
        추가하기
      </button>
    </div>
  );
}
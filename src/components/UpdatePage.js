import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";

export default function UpdatePage() {
  const { id } = useParams();
  const API_URL = "https://6915405584e8bd126af93985.mockapi.io/students";

  const [form, setForm] = useState({
    name: "",
    major: "",
    score: "",
    year: "",
  });

  const [editCount, setEditCount] = useState(0);

  const scoreRef = useRef(null);

  // 데이터 불러오기
  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then(res => res.json())
      .then(data => setForm({
        name: data.name,
        major: data.major,
        score: String(data.score),
        year: String(data.year),
      }));
  }, [id]);

  // 즉시 업데이트 (onChange 시 API PUT)
  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));

    // 유효성 검사
    if (field === "score") {
      const num = Number(value);
      if (num < 0 || num > 100) {
        alert("점수는 0~100 사이여야 합니다.");
        scoreRef.current.focus();
        return;
      }
    }

    // 수정 횟수 증가
    setEditCount(prev => prev + 1);

    // 즉시 API 반영
    sendUpdate(field, value);
  };

  const sendUpdate = async () => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        major: form.major,
        score: Number(form.score),
        year: Number(form.year),
      }),
    });
  };

  return (
    <div className="container mt-4">
      <h3>학생 정보 수정</h3>
      <p>총 수정 횟수: {editCount}</p>

      <input
        className="form-control mt-2"
        value={form.name}
        onChange={(e) => updateField("name", e.target.value)}
      />

      <input
        className="form-control mt-2"
        value={form.major}
        onChange={(e) => updateField("major", e.target.value)}
      />

      <input
        className="form-control mt-2"
        ref={scoreRef}
        type="number"
        value={form.score}
        onChange={(e) => updateField("score", e.target.value)}
      />

      <input
        className="form-control mt-2"
        type="number"
        value={form.year}
        onChange={(e) => updateField("year", e.target.value)}
      />
    </div>
  );
}
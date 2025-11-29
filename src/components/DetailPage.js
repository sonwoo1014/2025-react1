import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function DetailPage() {
  const { id } = useParams();
  const API_URL = "https://6915405584e8bd126af93985.mockapi.io/students";

  const [student, setStudent] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then(res => res.json())
      .then(data => setStudent(data));
  }, [id]);

  if (!student) return <div>Loading...</div>;

  return (
    <div className="container mt-3">
      <h3>학생 상세 정보</h3>
      <div>ID: {student.id}</div>
      <div>이름: {student.name}</div>
      <div>전공: {student.major}</div>
      <div>학년: {student.year}</div>
      <div>점수: {student.score}</div>
    </div>
  );
}
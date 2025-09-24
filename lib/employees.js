'use strict';

// In-memory store of employees for the current session
const employees = [];

function sanitize(str) {
  return String(str ?? '').trim();
}

function validateId(id) {
  const v = sanitize(id);
  if (!v) throw new Error('Employee ID cannot be empty');
  return v;
}

function validateName(name) {
  const v = sanitize(name);
  if (!v) throw new Error('Employee name cannot be empty');
  return v;
}

function addEmployee(id, name) {
  const cleanId = validateId(id);
  const cleanName = validateName(name);
  if (employees.some(e => e.id === cleanId)) {
    throw new Error(`Employee with ID "${cleanId}" already exists`);
  }
  const emp = { id: cleanId, name: cleanName };
  employees.push(emp);
  return emp;
}

function removeEmployee(id) {
  const cleanId = validateId(id);
  const idx = employees.findIndex(e => e.id === cleanId);
  if (idx === -1) return null;
  const [removed] = employees.splice(idx, 1);
  return removed;
}

function getEmployees() {
  // Return a shallow copy to prevent external mutation
  return employees.slice();
}

function findEmployee(id) {
  const cleanId = validateId(id);
  return employees.find(e => e.id === cleanId) || null;
}

module.exports = {
  addEmployee,
  removeEmployee,
  getEmployees,
  findEmployee,
};

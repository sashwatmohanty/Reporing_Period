import React, { useState, useMemo, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import { FaTrash } from "react-icons/fa";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);

export default function ReportingPeriodCard() {
  // --- state (unchanged) ---
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [count, setCount] = useState(0);
  const [type, setType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [preview, setPreview] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [warningMessage, setWarningMessage] = useState("");

  // --- add premium, responsive CSS once ---
  useEffect(() => {
const css = `
  /* -------- PREMIUM DARK RED-BLACK THEME -------- */

  /* Global modal backdrop */
  .rp-modal-backdrop {
    backdrop-filter: blur(12px);
    background: rgba(0, 0, 0, 0.75) !important;
  }

  /* Premium Card: Dark Glass + Red glow */
  .rp-card {
    background: linear-gradient(145deg, #1a1a1a, #2c2c2c);
    border-radius: 22px !important;
    padding: 30px !important;
    border: 1px solid rgba(255, 0, 0, 0.25);
    box-shadow:
      0 10px 25px rgba(0, 0, 0, 0.5),
      inset 0 0 20px rgba(255, 0, 0, 0.15);
  }

  .rp-header {
    border-bottom: 1px solid rgba(255, 0, 0, 0.25);
  }

  .rp-title {
    color: #ff3b3f;
    font-weight: 700;
    letter-spacing: -0.5px;
    font-size: 1.4rem;
    text-shadow: 0px 1px 3px rgba(0,0,0,0.6);
  }

  /* Premium Buttons */
  .rp-btn {
    background: linear-gradient(135deg, #ff1e1e, #990000);
    border-radius: 12px !important;
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 0, 0, 0.5);
    font-weight: 600;
    color: #fff;
  }

  .rp-btn:hover {
    background: linear-gradient(135deg, #ff3b3f, #cc0000);
    transform: translateY(-1px);
    transition: 0.2s;
  }

  /* Inputs */
  .rp-input {
    min-width: 72px;
    max-width: 220px;
    border-radius: 12px;
    padding: 10px 12px;
    border: 1px solid rgba(255, 0, 0, 0.3);
    background: rgba(30, 30, 30, 0.75);
    color: #fff;
    backdrop-filter: blur(6px);
  }

  .rp-input:focus {
    border-color: #ff3b3f;
    box-shadow: 0 0 6px rgba(255, 0, 0, 0.5);
    outline: none;
  }

  /* Grid container */
  .rp-grid {
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid rgba(255, 0, 0, 0.2);
    box-shadow: 0 4px 14px rgba(0,0,0,0.5);
    background: #1c1c1c;
  }

  /* AG Grid premium header */
  .ag-theme-alpine .ag-header {
    background: linear-gradient(135deg, #2c2c2c, #1a1a1a) !important;
    border-bottom: 1px solid rgba(255, 0, 0, 0.3);
  }

  .ag-header-cell-label {
    font-weight: 700;
    color: #ff3b3f !important;
  }

  /* Rows hover */
  .ag-row:hover {
    background-color: rgba(255, 0, 0, 0.1) !important;
  }

  /* Alerts */
  .rp-alert {
    border-radius: 10px;
    font-weight: 500;
    background: rgba(30,30,30,0.8);
    color: #ff3b3f;
    backdrop-filter: blur(6px);
  }

  /* Mobile responsive premium */
  @media (max-width: 768px) {
    .rp-card {
      width: 100% !important;
      height: 100% !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      padding: 20px !important;
    }
    .rp-controls {
      flex-direction: column;
      gap: 10px !important;
    }
    .rp-input,
    .rp-number,
    .rp-btn {
      width: 100% !important;
    }
  }
`;


    const style = document.createElement("style");
    style.setAttribute("data-rp-styles", "true");
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
    return () => {
      const existing = document.querySelector('style[data-rp-styles]');
      if (existing) existing.remove();
    };
  }, []);

  // --- logic (unchanged) ---
  const handleDeleteRow = (id) => {
    const newPreview = preview.filter((row) => row.id !== id);
    const resequenced = newPreview.map((row, index) => ({
      ...row,
      period: index + 1,
      label: `${String(index + 1).padStart(3, "0")} (${row.start} - ${row.end})`,
    }));
    setPreview(resequenced);
    setWarningMessage("");
  };

  const handleSave = () => {
    const uniqueRows = preview.filter(
      (row, index, self) =>
        index === self.findIndex((r) => r.start === row.start && r.end === row.end)
    );
    setPreview(uniqueRows);
    setSuccessMessage(`Saved ${uniqueRows.length} row(s) successfully!`);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const CustomTypeEditor = (props) => {
    const [value, setValue] = useState(props.value || "");
    React.useEffect(() => {
      const handleKeyDown = (e) => {
        if (e.key === "Enter") props.stopEditing();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [props]);
    return (
      <input
        list="type-options"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          outline: "none",
          padding: "6px",
          borderRadius: 6,
        }}
        autoFocus
      />
    );
  };

  const columnDefs = useMemo(
    () => [
      {
        headerName: "Reporting Period",
        field: "label",
        flex: 2,
        editable: true,
        cellEditor: "agTextCellEditor",
        cellStyle: { color: "#d97706", fontWeight: "500" },
      },
      {
        headerName: "Start Date",
        field: "start",
        flex: 1,
        editable: true,
        cellEditor: "agTextCellEditor",
      },
      {
        headerName: "End Date",
        field: "end",
        flex: 1,
        editable: true,
        cellEditor: "agTextCellEditor",
      },
      {
        headerName: "Type",
        field: "typeLabel",
        flex: 1,
        editable: true,
        cellEditor: CustomTypeEditor,
      },
      {
        headerName: "",
        field: "delete",
        width: 80,
        cellRenderer: (params) => (
          <button
            onClick={() => handleDeleteRow(params.data.id)}
            className="text-gray-500 hover:text-red-600 transition"
            title="Delete period"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <FaTrash />
          </button>
        ),
      },
    ],
    [preview]
  );

  const parseDateSafe = (s) => {
    if (!s) return null;
    const d = new Date(s);
    if (isNaN(d)) return null;
    return d;
  };

  const checkOverlap = (rows) => {
    const ranges = rows
      .map((r) => {
        const s = parseDateSafe(r.start);
        const e = parseDateSafe(r.end);
        if (!s || !e) return null;
        return { start: s, end: e };
      })
      .filter(Boolean);
    for (let i = 0; i < ranges.length; i++) {
      for (let j = i + 1; j < ranges.length; j++) {
        const a = ranges[i];
        const b = ranges[j];
        if (a.start <= b.end && b.start <= a.end) return true;
      }
    }
    return false;
  };

  const handleGenerate = () => {
    if (!startDate || !type || count <= 0) {
      alert("Please fill all fields and ensure count > 0");
      return;
    }

    const result = [];
    let current = new Date(startDate);

    const typeLabel =
      type === "Weeks(7 Days)"
        ? "Week"
        : type === "Biweekly"
        ? "Biweek"
        : type === "Calendar Months"
        ? "Month"
        : type === "Calendar Quarters"
        ? "Quarter"
        : type === "Semiannual"
        ? "Half Year"
        : type === "Annual"
        ? "Year"
        : type || "Period";

    for (let i = 0; i < count; i++) {
      const start = new Date(current);
      const end = new Date(current);

      switch (type) {
        case "Weeks(7 Days)":
          end.setDate(start.getDate() + 6);
          break;
        case "Biweekly":
          end.setDate(start.getDate() + 13);
          break;
        case "Calendar Months":
          end.setMonth(start.getMonth() + 1);
          end.setDate(end.getDate() - 1);
          break;
        case "Calendar Quarters":
          end.setMonth(start.getMonth() + 3);
          end.setDate(end.getDate() - 1);
          break;
        case "Semiannual":
          end.setMonth(start.getMonth() + 6);
          end.setDate(end.getDate() - 1);
          break;
        case "Annual":
          end.setFullYear(start.getFullYear() + 1);
          end.setDate(end.getDate() - 1);
          break;
        default:
          break;
      }

      const startStr = start.toISOString().split("T")[0];
      const endStr = end.toISOString().split("T")[0];
      const periodNum = preview.length + i + 1;
      const label = `${String(periodNum).padStart(3, "0")} (${startStr} - ${endStr})`;

      result.push({
        id: periodNum,
        period: periodNum,
        typeLabel,
        start: startStr,
        end: endStr,
        label,
      });

      end.setDate(end.getDate() + 1);
      current = new Date(end);
    }

    const newPreview = [...preview, ...result];

    if (checkOverlap(newPreview)) {
      setWarningMessage(
        "⚠️ The selected Start Date conflicts with another reporting period. Please adjust the date to avoid overlap."
      );
      return;
    }

    setPreview(newPreview);
    setWarningMessage("");
  };

  const handleReset = () => {
    setPreview([]);
    setType("");
    setStartDate("");
    setCount(0);
    setSuccessMessage("");
    setWarningMessage("");
  };

  const isGenerateDisabled = !startDate || !type || count <= 0;

  // --- UI (structure preserved but styled & responsive) ---
  return (
    <div className="p-6">
      <button
        onClick={() => setIsOpen(true)}
        className="btn btn-primary px-4 py-2 rounded-lg shadow rp-btn"
        aria-label="Open Reporting Period"
      >
        Open Reporting Period
      </button>

      {isOpen && (
        <div
          className={`position-fixed rp-modal-backdrop ${
            isMaximized ? "top-0 start-0 w-100 h-100" : "top-50 start-50 translate-middle"
          } p-4 d-flex justify-content-center align-items-center`}
          style={{
            zIndex: 1050,
            backgroundColor: isMaximized ? "rgba(0,0,0,0.12)" : "transparent",
          }}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`card shadow-lg p-4 overflow-auto rp-card ${
              isMaximized ? "w-100 h-100" : "w-75"
            }`}
            style={{ maxHeight: isMaximized ? "100vh" : "80vh", borderRadius: "0.75rem" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3 rp-header pb-2">
              <h4 className="card-title mb-0 rp-title">📊 Reporting Period</h4>
              <div className="d-flex gap-2">
                <button
                  onClick={() => setIsMaximized((p) => !p)}
                  className="btn btn-sm btn-light rp-btn"
                  aria-label="Toggle maximize"
                >
                  {isMaximized ? "🗗" : "🗖"}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn btn-sm btn-danger rp-btn"
                  aria-label="Close dialog"
                >
                  ✖
                </button>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 align-items-center mb-3 rp-controls">
              <div className="d-flex align-items-center rp-row">
                <button
                  onClick={() => setCount((c) => Math.max(0, c - 1))}
                  className="btn btn-outline-secondary rp-btn"
                  aria-label="Decrease count"
                >
                  -
                </button>

                <input
                  type="number"
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="form-control w-auto text-center rp-input rp-number"
                  aria-label="Count"
                />

                <button
                  onClick={() => setCount((c) => c + 1)}
                  className="btn btn-outline-secondary rp-btn"
                  aria-label="Increase count"
                >
                  +
                </button>
              </div>

              <input
                list="type-options"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="form-control w-auto rp-input"
                placeholder="Select or type..."
                aria-label="Period type"
              />
              <datalist id="type-options">
                <option value="Weeks(7 Days)" />
                <option value="Biweekly" />
                <option value="Calendar Months" />
                <option value="Calendar Quarters" />
                <option value="Semiannual" />
                <option value="Annual" />
              </datalist>

              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="form-control w-auto rp-input"
                aria-label="Start date"
              />

              <button
                onClick={handleGenerate}
                disabled={isGenerateDisabled}
                className={`btn ${isGenerateDisabled ? "btn-warning disabled" : "btn-warning rp-btn"}`}
              >
                Generate Preview
              </button>

              <button onClick={handleReset} className="btn btn-secondary rp-btn">
                Reset All
              </button>
            </div>

            <div>
              <h5 className="mb-2">Preview</h5>

              <div className="ag-theme-alpine rounded rp-grid" style={{ width: "100%" }}>
                <AgGridReact
                  rowData={preview}
                  columnDefs={columnDefs}
                  animateRows={true}
                  domLayout="autoHeight"
                  getRowId={(params) => params.data.id}
                />
              </div>

              {warningMessage && (
                <div className="alert alert-warning text-center mt-3 mb-0 rp-alert" role="status">
                  {warningMessage}
                </div>
              )}
              {successMessage && (
                <div className="alert alert-success text-center mt-3 mb-0 rp-alert" role="status">
                  {successMessage}
                </div>
              )}

              {preview.length > 0 && (
                <div className="d-flex flex-column align-items-center mt-3">
                  <button onClick={handleSave} className="btn btn-success mb-2 rp-btn">
                    Save
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

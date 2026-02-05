import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import "./Pagination.css";

const Pagination = ({ pagination, onPageChange }) => {
    if (!pagination || pagination.pages <= 1) return null;

    const { page, pages } = pagination;

    return (
        <div className="pagination">
            <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                className="btn btn-secondary"
            >
                <FaChevronLeft /> Previous
            </button>

            <div className="page-indicator">
                <span>{page}</span> / {pages}
            </div>

            <button
                onClick={() => onPageChange(page + 1)}
                disabled={page === pages}
                className="btn btn-secondary"
            >
                Next <FaChevronRight />
            </button>
        </div>
    );
};

export default Pagination;

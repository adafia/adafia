import React, { useState } from 'react';
import { Document, Page } from 'react-pdf';
import resume from './data/resume.pdf';
import './styles/resume.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLongArrowAltLeft,
  faLongArrowAltRight,
  faDownload,
} from '@fortawesome/free-solid-svg-icons';

export default function Resume() {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1); //setting 1 to show fisrt page

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  function changePage(offset) {
    setPageNumber(prevPageNumber => prevPageNumber + offset);
  }

  function previousPage() {
    changePage(-1);
  }

  function nextPage() {
    changePage(1);
  }

  const cv =
    'https://drive.google.com/file/d/1IjzjjbuHDDjj-liYrCxB5nWaB5QJZhKA/view?usp=sharing';

  return (
    <div className='pdf-parent'>
      <div className='pdf-wrapper' style={{ width: 500 }}>
        <Document
          className='pdf'
          file={resume}
          options={{ workerSrc: '/pdf.worker.js' }}
          onLoadSuccess={onDocumentLoadSuccess}
        >
          <Page pageNumber={pageNumber} />
        </Document>
        <div className='controls'>
          <button
            className='previous'
            type='button'
            disabled={pageNumber <= 1}
            onClick={previousPage}
          >
            <FontAwesomeIcon className='icon' icon={faLongArrowAltLeft} />
          </button>
          <p>
            {pageNumber || (numPages ? 1 : '--')} of {numPages || '--'}
          </p>
          <button
            className='next'
            type='button'
            disabled={pageNumber >= numPages}
            onClick={nextPage}
          >
            <FontAwesomeIcon className='icon' icon={faLongArrowAltRight} />
          </button>
        </div>
        <div>
          <a
            className='download'
            href={cv}
            target='_blank'
            rel='noopener noreferrer'
          >
            <FontAwesomeIcon className='icon' icon={faDownload} />
          </a>
        </div>

      </div>
    </div>
  );
}

import React, { SyntheticEvent } from 'react';
import celebration from '../../assets/brandIcons/celebration.png';

export default function SubmitModal({
  setViewModal
}: {
  setViewModal: (viewModal: boolean) => void;
}) {
  function modalHandler(event: SyntheticEvent) {
    if (!(event.target as HTMLElement).closest('#modal')) setViewModal(false);
  }
  return (
    <div>
      <div
        className="z-40 flex justify-center items-center fixed inset-0 bg-black/55 backdrop-blur-sm h-full w-full"
        id="modalWrap"
        onClick={modalHandler}>
        <div
          className="z-50 w-3/4 md:w-1/2 max-w-md bg-shade0 dark:bg-shade1 border border-shade3 text-shade8 text-center flex flex-col justify-center items-center space-y-4 rounded-xl p-6 shadow-xl"
          id="modal">
          <img className="mt-2 w-[128px]" src={celebration} alt="Celebration" />
          <div className="text-xl">Thank you for your message!</div>
          <div className="text-base">
            I will get back in touch in 24-48 hours.
          </div>
          <button
            type="button"
            className="btn-cta-secondary"
            onClick={() => setViewModal(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

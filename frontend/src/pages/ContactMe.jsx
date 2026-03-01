import React from 'react';

const ContactMe = () => {
  return (
    <footer className="w-full border-t border-orange-100 bg-orange-50 px-6 py-12 md:px-10">
      <div className="mx-auto max-w-6xl rounded-2xl border border-orange-100 bg-white p-6 shadow-lg md:p-8">
        <h2 className="text-3xl font-bold text-slate-900">
          Get in <span className="text-orange-600">Touch</span>
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-orange-100 bg-orange-50/40 p-4">
            <p className="text-sm font-semibold text-slate-500">Name</p>
            <p className="mt-1 text-lg font-medium text-slate-900">Kintul Bshah</p>
          </div>

          <div className="rounded-xl border border-orange-100 bg-orange-50/40 p-4">
            <p className="text-sm font-semibold text-slate-500">Email</p>
            <a href="mailto:kintulbshah141@gmail.com" className="mt-1 inline-block text-lg font-medium text-orange-600 hover:text-orange-700">
              kintulbshah141@gmail.com
            </a>
          </div>

          <div className="rounded-xl border border-orange-100 bg-orange-50/40 p-4">
            <p className="text-sm font-semibold text-slate-500">GitHub</p>
            <a href="https://github.com/Kintul141" target="_blank" rel="noreferrer" className="mt-1 inline-block text-lg font-medium text-orange-600 hover:text-orange-700">
              github.com
            </a>
          </div>

          <div className="rounded-xl border border-orange-100 bg-orange-50/40 p-4">
            <p className="text-sm font-semibold text-slate-500">LinkedIn</p>
            <a href="https://www.linkedin.com/in/kintul-shah-2b3125360/" target="_blank" rel="noreferrer" className="mt-1 inline-block text-lg font-medium text-orange-600 hover:text-orange-700">
              linkedin.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ContactMe;

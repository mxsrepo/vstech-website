const UserNotRegisteredError = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-8">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto bg-rose-100 dark:bg-rose-900/50 rounded-2xl flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">User Not Registered</h1>
          <p className="text-slate-500 dark:text-slate-400">
            Your account has not been activated yet. Please contact support to complete registration.
          </p>
        </div>
        <div className="pt-6">
          <a href="/contact" className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-500 text-white font-bold py-3 px-4 rounded-xl text-center block transition-all hover:shadow-lg">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default UserNotRegisteredError;


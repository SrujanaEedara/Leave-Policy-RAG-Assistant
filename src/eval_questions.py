EVAL_QUESTIONS = [
    {
        "question": "How many earned leaves are permitted per year at Affine?",
        "ground_truth": (
            "The maximum number of earned leaves permitted in a year is 18 days. "
            "At the start of each month, 1.5 days would be added to the EL balance."
        ),
    },
    {
        "question": "What is the maximum earned leave carry forward limit?",
        "ground_truth": (
            "The maximum number of unutilized earned leaves that can be carried forward "
            "to the next fiscal year is capped at 10 days."
        ),
    },
    {
        "question": "How many sick leaves are granted per financial year?",
        "ground_truth": (
            "Employees are granted 12 days of sick leaves for the financial year. "
            "At the start of each month, 1 day would be added to the sick leave balance."
        ),
    },
    {
        "question": "Can unused sick leaves be carried forward to the next year?",
        "ground_truth": (
            "Unused sick leaves will expire at the end of the fiscal year and "
            "cannot be accumulated or carried forward to the next fiscal year."
        ),
    },
    {
        "question": "What happens if an employee takes more than two sick leaves at a time?",
        "ground_truth": (
            "If an employee avails more than two sick leaves at a time, it will "
            "automatically fall into the category of Earned Leave."
        ),
    },
    {
        "question": "When is a doctor's certificate required for sick leave?",
        "ground_truth": (
            "In case of sick leave amounting to more than 2 consecutive days, "
            "a doctor's certificate of illness is mandatory."
        ),
    },
    {
        "question": "Can new joiners avail leaves in advance?",
        "ground_truth": (
            "An employee cannot avail leaves in advance within 6 months of the date of joining."
        ),
    },
    {
        "question": "What is the minimum earned leaves employees should use in a fiscal year?",
        "ground_truth": (
            "Employees are encouraged to plan their leaves and utilize minimum "
            "8 earned leaves in a fiscal year."
        ),
    },
    {
        "question": "What happens to accrued EL and SL balance when an employee transfers from India to US or Singapore?",
        "ground_truth": (
            "For any transferred employee from India to the US/Singapore or vice versa, "
            "EL balance as of their last working day will be paid out with full & final settlement, "
            "while remaining SL/CL will lapse."
        ),
    },
    {
        "question": "Is the sandwich rule applicable for leaves at Affine?",
        "ground_truth": (
            "No, if a weekend or public holiday falls between two leave days, it will NOT be counted as leave. "
            "The Sandwich rule is NOT applicable at Affine."
        ),
    },
]


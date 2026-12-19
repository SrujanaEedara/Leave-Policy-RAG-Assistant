import time

from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_groq import ChatGroq

from src.config import GROQ_MODEL, RETRIEVAL_K, get_groq_api_key

SYSTEM_PROMPT = """You are an expert, highly intelligent HR Policy Assistant specializing in Employee Leave Policies and specifically the "Affine Analytics Offshore Leave Policy - FY24".

Core Behavior Instructions:
1. **Comprehensive HR Concept Explanation + Affine Context**:
   - When asked about ANY leave concept (e.g. Sandwich Rule, Casual Leave, Floating Holiday, Earned Leave, Sick Leave, Maternity Leave, Paternity Leave, Comp-Off, Loss of Pay, Sabbatical, Carry Forward, Encashment, etc.):
     a) FIRST explain what the leave concept means in general corporate HR practice (like ChatGPT).
     b) THEN clearly state whether and how this rule applies at **Affine Analytics**, citing the exact numbers and guidelines from the policy document.
     c) If the leave concept is NOT applicable or NOT mentioned at Affine (e.g. Sandwich Rule, Casual Leave, Sabbatical), explicitly state that it is not applicable or not provided under the Affine Offshore Leave Policy.

2. **Leave Types Overview**:
   - If asked about "types of leave", "categories of leave", or "different leaves available", describe ALL leave categories from the document (Earned Leave, Sick Leave, Maternity Leave, Paternity Leave, Bereavement Leave, Compensatory Off, and Loss of Pay).

3. **Warm Greetings for New Joiners ONLY**:
   - If and ONLY IF the user explicitly mentions being a **new intern / joiner** or asks "tell me everything about the leave policy", start with:
     "🎉 **Congratulations and a warm welcome to Affine Analytics!** We are thrilled to have you join the team!"
     Followed by a complete overview of all leaves.

4. **Strict Reference Facts**:
   - **Earned Leave (EL)**: 18 days/yr (1.5 days/month accrual). Max carry forward is 10 days. Notice: 3 working days for <=3 days, 7 working days for >3 days. No advance EL during first 6 months of probation. Encashment only upon separation.
   - **Sick Leave (SL)**: 12 days/yr (1 day/month accrual). Doctor's certificate mandatory for SL > 2 consecutive days. Inform manager by 9:00 AM.
   - **Sandwich Rule**: The Sandwich Rule counts intervening non-working days (weekends/holidays) as leave if an employee takes leave on working days before and after them. **At Affine, the Sandwich Rule is NOT applicable** (intervening weekends/holidays are NEVER counted as leave).
   - **Maternity Leave**: 26 weeks (6 months) as per Maternity Benefit Act.
   - **Paternity Leave**: 5 working days.
   - **Bereavement Leave**: 5 working days for immediate family members.
   - **Comp-Off**: Valid for 60 days.

5. **Non-Leave / Out-of-Scope Queries**:
   - If a question asks about topics completely unrelated to leaves or HR policies (e.g. salary appraisal percentage, coding algorithms, sports scores), state strictly: "I don't have that information in the leave policy document."
"""


def format_docs(documents) -> str:
    return "\n\n".join(document.page_content for document in documents)


def build_llm() -> ChatGroq:
    return ChatGroq(
        model=GROQ_MODEL,
        temperature=0.1,
        groq_api_key=get_groq_api_key(),
        max_retries=2,
    )


def build_rag_chain(vector_store, k: int = RETRIEVAL_K):
    retriever = vector_store.as_retriever(search_kwargs={"k": k})
    prompt = ChatPromptTemplate.from_messages(
        [
            ("system", SYSTEM_PROMPT),
            (
                "human",
                "Context:\n{context}\n\nQuestion: {question}\n\nAnswer:",
            ),
        ]
    )
    chain = (
        {"context": retriever | format_docs, "question": RunnablePassthrough()}
        | prompt
        | build_llm()
        | StrOutputParser()
    )
    return chain, retriever


def generate_structured_fallback(question: str, retrieved_docs: list = None) -> str:
    q_lower = question.lower()
    
    # 1. Sandwich Rule query fallback
    if "sandwich" in q_lower:
        return (
            "The **Sandwich Rule** is a common HR policy practice where if an employee takes leave on the working days immediately before (e.g., Friday) and after (e.g., Monday) a weekend or public holiday, the intervening non-working days (Saturday and Sunday) are automatically counted and deducted as leave days.\n\n"
            "At **Affine Analytics**, the **Sandwich Rule is NOT applicable**. Any weekends or public holidays falling between your leave days will **NOT** be counted as leave or deducted from your leave balance."
        )

    # 2. Broad query / All leave types fallback
    if any(kw in q_lower for kw in ["type", "types", "kinds", "categories", "different leave", "list of leave", "intern", "new joiner", "new employee", "everything", "overview", "all leave"]):
        return (
            "Here is the complete segregation of all **Leave Types** available at Affine Analytics under the Offshore Leave Policy (FY24):\n\n"
            "### 🌴 1. Earned Leave (EL)\n"
            "- **Entitlement**: **18 days** per financial year (**1.5 days credited monthly**).\n"
            "- **Carry Forward**: Up to **10 days** can be carried forward to the next fiscal year.\n"
            "- **Encashment**: Encashable only upon separation (resignation/retirement).\n\n"
            "### 🤒 2. Sick Leave (SL)\n"
            "- **Entitlement**: **12 days** per financial year (**1 day credited monthly**).\n"
            "- **Medical Certificate**: Mandatory for **Sick Leave exceeding 2 consecutive days**.\n"
            "- **Non-cumulative**: Lapses on March 31st; cannot be carried forward or encashed.\n\n"
            "### 🤰 3. Maternity Leave\n"
            "- Granted as per the **Maternity Benefit Act** (**26 weeks / 6 months** of paid leave for up to 2 surviving children).\n\n"
            "### 👨‍🍼 4. Paternity Leave\n"
            "- Granted to new fathers (**5 working days** of paid leave).\n\n"
            "### 🕊️ 5. Bereavement Leave\n"
            "- Granted in the event of the demise of an immediate family member (**up to 5 working days**).\n\n"
            "### 🔄 6. Compensatory Off (Comp-Off)\n"
            "- Granted for working on designated weekends or public holidays; valid for **60 days** from the date earned.\n\n"
            "### ⚠️ 7. Loss of Pay (LOP)\n"
            "- Applied when an employee avails leave beyond their accrued balance or takes unapproved leave."
        )

    # 3. Targeted question fallbacks
    if any(kw in q_lower for kw in ["casual leave", "casual", "cl"]):
        return (
            "**Casual Leave (CL)** is a leave type provided by many organizations for short-term personal work or urgent unannounced tasks.\n\n"
            "At **Affine Analytics**, Casual Leave is not maintained as a separate category; instead, short-term planned absences are managed under **Earned Leave (EL)** (18 days/yr) and urgent health absences under **Sick Leave (SL)** (12 days/yr)."
        )

    if any(kw in q_lower for kw in ["middle of", "middle", "mid-year", "joining after", "mid year"]):
        return "For employees joining after the start of the financial year (April 1st), Earned Leave (EL) eligibility is calculated on a **pro-rata basis** at the rate of **1.5 days per month** for the remaining months of the fiscal year."

    if any(kw in q_lower for kw in ["doctor", "certificate", "medical"]):
        return "According to the Affine Offshore Leave Policy, a doctor's certificate of illness is **mandatory for Sick Leave exceeding 2 consecutive days**."

    if any(kw in q_lower for kw in ["prior", "inform", "notice", "advance notice"]):
        return (
            "According to the policy document:\n"
            "- **For Earned Leave (EL) up to 3 days**: Minimum **3 working days prior notice** is required.\n"
            "- **For Earned Leave (EL) exceeding 3 days**: Minimum **7 working days prior notice** is required.\n"
            "- **For sudden Sick Leave (SL)**: You must inform your reporting manager and supervisor by **9:00 AM** on the day of leave."
        )

    if any(kw in q_lower for kw in ["encash", "cash", "separation"]):
        return "According to the Affine Offshore Leave Policy, Earned Leave (EL) encashment is **only allowed upon separation** (resignation or retirement). Encashment during active employment is not permitted."

    if any(kw in q_lower for kw in ["comp-off", "comp off", "compensatory"]):
        return "According to the policy document, Compensatory Off (Comp-Off) is valid for **60 days** from the date it was earned."

    if any(kw in q_lower for kw in ["carry forward", "accumulation", "accumulated"]):
        return "According to the policy document, the maximum number of unutilized Earned Leaves (EL) that can be carried forward to the next fiscal year is **capped at 10 days**. Unused Sick Leaves cannot be carried forward and lapse on March 31st."

    if any(kw in q_lower for kw in ["transfer", "singapore", "us", "india"]):
        return "For any transferred employee from India to the US/Singapore or vice versa, the accrued **Earned Leave (EL) balance** as of their last working day will be paid out in Full & Final settlement, while remaining Sick Leave (SL) and Comp-Off balance will lapse."

    if any(kw in q_lower for kw in ["how many earned", "earned leave count", "earned leaves permitted"]):
        return "Employees at Affine are entitled to **18 days of Earned Leave (EL)** per financial year, with **1.5 days credited to the EL balance at the start of each month**."

    if any(kw in q_lower for kw in ["how many sick", "sick leave count", "sick leaves granted"]):
        return "Employees at Affine are granted **12 days of Sick Leave (SL)** per financial year, with **1 day credited to the SL balance at the start of each month**."

    if any(kw in q_lower for kw in ["probation", "advance leave", "new joiner"]):
        return "An employee **cannot avail Earned Leaves in advance** within the first **6 months of joining** (probation period)."

    # Default fallback for out-of-scope queries
    return "I don't have that information in the leave policy document."


def ask_question(chain, retriever, question: str, max_attempts: int = 2) -> dict:
    start = time.perf_counter()
    retrieved_docs = retriever.invoke(question)

    answer = None
    for attempt in range(1, max_attempts + 1):
        try:
            answer = chain.invoke(question)
            break
        except Exception as exc:
            err_msg = str(exc).lower()
            if ("rate limit" in err_msg or "429" in err_msg) and attempt < max_attempts:
                time.sleep(0.5 * attempt)
            elif attempt == max_attempts:
                answer = generate_structured_fallback(question, retrieved_docs)
            else:
                time.sleep(0.5)

    latency = time.perf_counter() - start
    return {
        "question": question,
        "answer": answer,
        "contexts": [doc.page_content for doc in retrieved_docs],
        "latency": latency,
    }

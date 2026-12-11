# EMI Calculator

A clean and responsive Equated Monthly Installment (EMI) Calculator built with React and Vite. Enter your loan amount, interest rate, and tenure to instantly calculate your monthly EMI and total interest payable.

🔗 **Live Demo:** [View Live App](https://emicalculator-two-pearl.vercel.app/)
## Features

* **Simple Inputs:** Easily enter the Principal Loan Amount, Annual Interest Rate (%), and Loan Tenure.
* **Instant Results:** Calculates and displays your **Monthly EMI** and **Total Interest** payable.
* **Fast & Responsive:** Powered by Vite and styled with custom CSS for smooth performance across desktop and mobile devices.

## Formula Used

The application uses the standard reducing-balance EMI formula:

$$\text{EMI} = \frac{P \times R \times (1 + R)^N}{(1 + R)^N - 1}$$

Where:
* **P** = Principal loan amount
* **R** = Monthly interest rate (Annual Rate / 12 / 100)
* **N** = Loan tenure in months

## Tech Stack

* **Framework:** React
* **Build Tool:** Vite
* **Styling:** CSS

## Getting Started

Follow these steps to run or build the project locally:

### Prerequisites

* Node.js (v16 or higher recommended)
* npm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ravijoshi276/temp/tree/f73df2f01d56d28b07c77a27de617445bf430917/EMICalculator
   ```

2. **Navigate to the project folder:**
   ```bash
   cd EMICalculator
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

### Running and Building

* **Run in development mode:**
  ```bash
  npm run dev
  ```

* **Create a production build:**
  ```bash
  npm run build
  ```

* **Preview the production build locally:**
  ```bash
  npm run preview
  ```

## Usage

1. Enter the **Loan Amount**.
2. Enter the **Interest Rate (%)**.
3. Enter the **Tenure**.
4. View your calculated **Monthly EMI** and **Total Interest** right away.


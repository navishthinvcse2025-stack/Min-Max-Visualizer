# Experiment 5 – Divide and Conquer Min-Max

## CS5303 – Design and Analysis of Algorithms Lab

### Experiment Title

**To Find Min-Max Value by Applying Divide and Conquer Technique**

---

## Aim

To find the minimum and maximum values in an array by applying the **Divide and Conquer** technique.

---

## Problem Statement

Given an array of elements, find the minimum and maximum values using the Divide and Conquer approach.

The program also compares the number of comparisons performed by the Divide and Conquer approach with the naive approach.

---

## Algorithm Used

### Divide and Conquer Min-Max

The array is recursively divided into two halves.

1. If the subarray contains one element, that element is both the minimum and maximum.
2. If the subarray contains two elements, compare them once to determine the minimum and maximum.
3. Otherwise, divide the array into two halves.
4. Recursively find the minimum and maximum of the left half.
5. Recursively find the minimum and maximum of the right half.
6. Compare the two minimum values to obtain the overall minimum.
7. Compare the two maximum values to obtain the overall maximum.
8. Return the overall minimum and maximum.

The number of comparisons is counted during the actual execution of the algorithm.

---

## Naive Approach

For comparison, a linear approach is also implemented.

Each element after the first is compared with the current minimum and maximum.

Therefore, for an array of `n` elements:

**Naive comparisons = 2(n - 1)**

---

## Theoretical Comparison Formula

For the Divide and Conquer approach, the comparison count specified in the lab manual is:

**3n/2 - 2**

This formula is used for the performance comparison with array sizes:

* 10
* 100
* 1000
* 10000

---

## Website Features

This mini website provides:

* Modern responsive user interface
* User-defined integer array input
* Lab manual sample input
* Random array generation
* Minimum value calculation
* Maximum value calculation
* Divide and Conquer comparison count
* Naive comparison count
* Comparison reduction percentage
* Array visualization
* Divide and Conquer execution steps
* Performance comparison table
* Comparison chart
* Dynamic Flask backend processing

The actual Divide and Conquer algorithm is executed in the Python backend. Results are not hard-coded.

---

## Technologies Used

* HTML5
* CSS3
* JavaScript
* Python 3
* Flask
* Chart.js

---

## Project Structure

```text
Experiment-5/
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── app.py
├── algorithms.py
├── requirements.txt
└── README.md
```

---

## Installation

### 1. Open the project folder

Open the `Experiment-5` folder in VS Code.

### 2. Create a virtual environment (optional)

```bash
python3 -m venv venv
```

Activate it on macOS:

```bash
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip3 install -r requirements.txt
```

---

## How to Run

Start the Flask application:

```bash
python3 app.py
```

The application will run at:

```text
http://127.0.0.1:5000
```

Open this address in Safari or Chrome.

---

## Example Input

The sample input used for the experiment is:

```text
3, 1, 7, 4, 9, 2, 8, 5, 6, 0
```

---

## Example Result

For the above input:

```text
Minimum = 0
Maximum = 9
Divide and Conquer Comparisons = 13
Naive Comparisons = 18
```

The Divide and Conquer result is obtained by executing the recursive algorithm in the Python backend.

---

## Performance Comparison

The website compares the Divide and Conquer and naive approaches for:

```text
10
100
1000
10000
```

elements.

The comparison table displays:

* Array size
* Divide and Conquer comparisons
* Naive comparisons
* Theoretical comparison value
* Comparison reduction

---

## Time Complexity

### Divide and Conquer

**Time Complexity: O(n)**

The array is divided recursively, but every element is processed as part of the recursive comparisons.

### Naive Approach

**Time Complexity: O(n)**

Each element is examined once with respect to the current minimum and maximum.

---

## Space Complexity

### Divide and Conquer

**Space Complexity: O(log n)**

The recursive calls create a recursion stack whose depth is logarithmic for balanced division.

### Naive Approach

**Space Complexity: O(1)**

Only a constant amount of additional space is required.

---

## Flask Backend

The Flask backend provides the following routes:

### Home

```text
GET /
```

Loads the experiment website.

### Analyze

```text
POST /analyze
```

Receives the array from JavaScript, executes the actual Divide and Conquer Min-Max algorithm, performs the comparison analysis, and returns the results as JSON.

---

## Expected Working Flow

```text
User enters array
       ↓
JavaScript sends array to Flask
       ↓
Flask receives input
       ↓
Divide and Conquer algorithm executes
       ↓
Minimum and Maximum are calculated
       ↓
Comparison counts are calculated
       ↓
Results returned as JSON
       ↓
JavaScript updates the website
       ↓
Results + visualization + comparison chart displayed
```

---

## Conclusion

The experiment demonstrates how the **Divide and Conquer** technique can be applied to determine the minimum and maximum values of an array. The website also provides a comparison with the naive approach based on the number of comparisons performed.

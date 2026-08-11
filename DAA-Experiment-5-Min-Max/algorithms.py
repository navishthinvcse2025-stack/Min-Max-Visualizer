# ============================================================
# CS5303 - Design and Analysis of Algorithms Lab
# Experiment 5
# To Find Min-Max Value by Applying Divide and Conquer Technique
# ============================================================

import random


# ------------------------------------------------------------
# DIVIDE AND CONQUER MIN-MAX
# ------------------------------------------------------------

def min_max_dc(arr, low, high, steps=None):
    """
    Finds minimum and maximum using Divide and Conquer.

    Parameters:
        arr   : input array
        low   : starting index
        high  : ending index
        steps : list used to store visualization steps

    Returns:
        (minimum, maximum, comparison_count)
    """

    comparison_count = 0

    # --------------------------------------------------------
    # BASE CASE 1: SINGLE ELEMENT
    # --------------------------------------------------------

    if low == high:

        if steps is not None:
            steps.append({
                "type": "base",
                "low": low,
                "high": high,
                "min": arr[low],
                "max": arr[low]
            })

        return arr[low], arr[low], 0


    # --------------------------------------------------------
    # BASE CASE 2: TWO ELEMENTS
    # One comparison is required.
    # --------------------------------------------------------

    if high == low + 1:

        comparison_count += 1

        if arr[low] < arr[high]:

            minimum = arr[low]
            maximum = arr[high]

        else:

            minimum = arr[high]
            maximum = arr[low]


        if steps is not None:
            steps.append({
                "type": "base",
                "low": low,
                "high": high,
                "min": minimum,
                "max": maximum
            })


        return minimum, maximum, comparison_count


    # --------------------------------------------------------
    # DIVIDE
    # --------------------------------------------------------

    mid = (low + high) // 2


    if steps is not None:
        steps.append({
            "type": "divide",
            "low": low,
            "high": high,
            "mid": mid
        })


    # --------------------------------------------------------
    # CONQUER - LEFT HALF
    # --------------------------------------------------------

    left_min, left_max, left_comparisons = min_max_dc(
        arr,
        low,
        mid,
        steps
    )


    # --------------------------------------------------------
    # CONQUER - RIGHT HALF
    # --------------------------------------------------------

    right_min, right_max, right_comparisons = min_max_dc(
        arr,
        mid + 1,
        high,
        steps
    )


    comparison_count += (
        left_comparisons +
        right_comparisons
    )


    # --------------------------------------------------------
    # COMBINE
    #
    # Compare the two minimum values.
    # Compare the two maximum values.
    #
    # Total = 2 comparisons.
    # --------------------------------------------------------

    comparison_count += 1

    if left_min < right_min:
        overall_min = left_min
    else:
        overall_min = right_min


    comparison_count += 1

    if left_max > right_max:
        overall_max = left_max
    else:
        overall_max = right_max


    if steps is not None:
        steps.append({
            "type": "combine",
            "low": low,
            "high": high,
            "min": overall_min,
            "max": overall_max
        })


    return (
        overall_min,
        overall_max,
        comparison_count
    )


# ------------------------------------------------------------
# NAIVE MIN-MAX
# ------------------------------------------------------------

def min_max_naive(arr):
    """
    Finds minimum and maximum using the naive linear approach.

    For every element after the first:
        1 comparison for minimum
        1 comparison for maximum

    Total comparisons = 2(n - 1)
    """

    if not arr:
        raise ValueError("Array cannot be empty.")


    minimum = arr[0]
    maximum = arr[0]

    comparisons = 0


    for value in arr[1:]:

        # Compare with current minimum
        comparisons += 1

        if value < minimum:
            minimum = value


        # Compare with current maximum
        comparisons += 1

        if value > maximum:
            maximum = value


    return minimum, maximum, comparisons


# ------------------------------------------------------------
# THEORETICAL COMPARISON FORMULA
# ------------------------------------------------------------

def theoretical_comparisons(n):
    """
    The Lab Manual specifies:

        3n/2 - 2

    for the Divide & Conquer approach.

    This formula is used for the required
    even-sized performance inputs.
    """

    if n < 2:
        return 0

    return (3 * n) // 2 - 2


# ------------------------------------------------------------
# PERFORMANCE ANALYSIS
# ------------------------------------------------------------

def performance_analysis():
    """
    Performs the comparison analysis required by
    the Lab Manual.

    Required sizes:
        10
        100
        1000
        10000
    """

    sizes = [10, 100, 1000, 10000]

    results = []


    for size in sizes:

        # Generate random array as in the Lab Manual.
        arr = [
            random.randint(1, 10000)
            for _ in range(size)
        ]


        # ----------------------------------------------------
        # Divide & Conquer
        # ----------------------------------------------------

        _, _, dc_comparisons = min_max_dc(
            arr,
            0,
            len(arr) - 1
        )


        # ----------------------------------------------------
        # Naive
        # ----------------------------------------------------

        _, _, naive_comparisons = min_max_naive(
            arr
        )


        # ----------------------------------------------------
        # Theoretical Formula
        # ----------------------------------------------------

        formula = theoretical_comparisons(
            size
        )


        results.append({
            "size": size,
            "dc_comparisons": dc_comparisons,
            "naive_comparisons": naive_comparisons,
            "formula": formula
        })


    return results


# ------------------------------------------------------------
# COMPLETE ANALYSIS FOR USER INPUT
# ------------------------------------------------------------

def analyze_array(arr):
    """
    Executes the complete Experiment 5 analysis
    for the array supplied by the user.

    Returns all information required by the website.
    """

    if not isinstance(arr, list):
        raise ValueError(
            "Input must be a list."
        )


    if len(arr) == 0:
        raise ValueError(
            "Array cannot be empty."
        )


    # Ensure every value is an integer

    for value in arr:

        if not isinstance(value, int):
            raise ValueError(
                "Array must contain integers only."
            )


    # --------------------------------------------------------
    # Execution steps
    #
    # Steps are useful for visualization.
    # For very large arrays, generating every recursive step
    # would create unnecessary data.
    # --------------------------------------------------------

    steps = []

    if len(arr) <= 64:

        minimum, maximum, dc_comparisons = min_max_dc(
            arr,
            0,
            len(arr) - 1,
            steps
        )

    else:

        minimum, maximum, dc_comparisons = min_max_dc(
            arr,
            0,
            len(arr) - 1
        )


    # --------------------------------------------------------
    # Naive algorithm
    # --------------------------------------------------------

    naive_minimum, naive_maximum, naive_comparisons = (
        min_max_naive(arr)
    )


    # --------------------------------------------------------
    # Safety check
    # Both algorithms must produce the same result.
    # --------------------------------------------------------

    if minimum != naive_minimum:
        raise RuntimeError(
            "Divide and Conquer minimum does not match "
            "the naive result."
        )


    if maximum != naive_maximum:
        raise RuntimeError(
            "Divide and Conquer maximum does not match "
            "the naive result."
        )


    # --------------------------------------------------------
    # Reduction percentage
    # --------------------------------------------------------

    if naive_comparisons > 0:

        reduction_percentage = (
            (
                naive_comparisons -
                dc_comparisons
            )
            /
            naive_comparisons
        ) * 100

    else:

        reduction_percentage = 0


    # Add final step for visualization

    if len(arr) <= 64:

        steps.append({
            "type": "final",
            "low": 0,
            "high": len(arr) - 1,
            "min": minimum,
            "max": maximum
        })


    return {
        "min": minimum,
        "max": maximum,
        "dc_comparisons": dc_comparisons,
        "naive_comparisons": naive_comparisons,
        "reduction_percentage": reduction_percentage,
        "steps": steps
    }


# ------------------------------------------------------------
# TEST
# ------------------------------------------------------------

if __name__ == "__main__":

    sample_array = [
        3, 1, 7, 4, 9,
        2, 8, 5, 6, 0
    ]


    result = analyze_array(
        sample_array
    )


    print("Array:", sample_array)

    print(
        "Min:",
        result["min"]
    )

    print(
        "Max:",
        result["max"]
    )

    print(
        "D&C Comparisons:",
        result["dc_comparisons"]
    )

    print(
        "Naive Comparisons:",
        result["naive_comparisons"]
    )

    print(
        "Reduction:",
        round(
            result["reduction_percentage"],
            2
        ),
        "%"
    )


    print()
    print(
        "Size      DC Comps      Naive Comps      Formula"
    )

    print(
        "-" * 55
    )


    performance = performance_analysis()


    for row in performance:

        print(
            f"{row['size']:>5}"
            f"{row['dc_comparisons']:>15}"
            f"{row['naive_comparisons']:>17}"
            f"{row['formula']:>15}"
        )
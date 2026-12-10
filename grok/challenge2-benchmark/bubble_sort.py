"""Bubble sort — the code used in the benchmark prompt.

Prompt: "Write a Python bubble sort algorithm and explain how it works"
"""


def bubble_sort(arr):
    """Sort a list in place, ascending, using bubble sort.

    How it works: the algorithm makes repeated passes over the list.
    On each pass it compares each pair of neighbouring items and swaps
    them if they are in the wrong order, so the largest unsorted item
    "bubbles" to the end of the list. After each pass, one more item
    is in its final position, so the next pass can stop one item
    earlier. If a whole pass makes no swaps, the list is already
    sorted and the algorithm stops early.

    Time complexity: O(n^2) in the worst and average case
    (every pair may need comparing), O(n) in the best case
    (already sorted, one pass, no swaps). Space: O(1) extra.
    """
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr


if __name__ == "__main__":
    print(bubble_sort([5, 2, 9, 1, 7, 6]))  # [1, 2, 5, 6, 7, 9]
    print(bubble_sort([]))                  # []
    print(bubble_sort([1, 2, 3]))           # [1, 2, 3] — already sorted, one pass

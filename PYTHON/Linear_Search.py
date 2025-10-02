"""
Algorithm: Linear Search
Description: Linear Search traverses a list sequentially to find a target element. 
             It returns the index of the target if found, otherwise -1.
Time Complexity: O(n), where n is the number of elements in the list.
Space Complexity: O(1), as no extra significant space is used.
Author: Your Name
"""

def linear_search(arr, target):
    """
    Perform linear search to find the target value in the given list.

    Args:
        arr (list): The list to be searched.
        target: The value to be searched for.

    Returns:
        int: The index of the target value if found, otherwise -1.

    Raises:
        ValueError: If the input list is empty.
    """
    if not arr:
        raise ValueError("Input list is empty")

    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1


def main():
    """Test the algorithm with example cases."""
    # Test Case 1
    test_data = [1, 2, 3, 4, 5]
    target = 3
    result = linear_search(test_data, target)
    print(f"Test Case 1: Element {target} found at index {result}")

    # Test Case 2 - Element not in list
    target = 10
    result = linear_search(test_data, target)
    print(f"Test Case 2: Element {target} found at index {result}")

    # Test Case 3 - Edge case (empty list)
    edge_case = []
    try:
        result = linear_search(edge_case, 1)
        print(f"Edge Case Result: {result}")
    except ValueError as e:
        print(f"Handled Edge Case: {e}")


if __name__ == "__main__":
    main()

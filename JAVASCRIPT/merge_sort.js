/**
 * Merge Sort Algorithm Implementation in JavaScript
 * 
 * Merge sort is a divide-and-conquer algorithm that divides the input array
 * into two halves, calls itself for the two halves, and then merges the two sorted halves.
 * 
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */

function mergeSort(arr) {
    // Base case: array with 0 or 1 element is already sorted
    if (arr.length <= 1) {
        return arr;
    }
    
    // Divide the array into two halves
    const mid = Math.floor(arr.length / 2);
    const leftHalf = arr.slice(0, mid);
    const rightHalf = arr.slice(mid);
    
    // Recursively sort both halves
    const sortedLeft = mergeSort(leftHalf);
    const sortedRight = mergeSort(rightHalf);
    
    // Merge the sorted halves
    return merge(sortedLeft, sortedRight);
}

function merge(left, right) {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    // Compare elements from both arrays and add the smaller one to result
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] <= right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }
    
    // Add remaining elements from left array
    while (leftIndex < left.length) {
        result.push(left[leftIndex]);
        leftIndex++;
    }
    
    // Add remaining elements from right array
    while (rightIndex < right.length) {
        result.push(right[rightIndex]);
        rightIndex++;
    }
    
    return result;
}

// In-place merge sort implementation
function mergeSortInPlace(arr, left = 0, right = arr.length - 1) {
    if (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        // Sort first and second halves
        mergeSortInPlace(arr, left, mid);
        mergeSortInPlace(arr, mid + 1, right);
        
        // Merge the sorted halves
        mergeInPlace(arr, left, mid, right);
    }
}

function mergeInPlace(arr, left, mid, right) {
    // Create temporary arrays for left and right subarrays
    const leftArray = arr.slice(left, mid + 1);
    const rightArray = arr.slice(mid + 1, right + 1);
    
    let leftIndex = 0;
    let rightIndex = 0;
    let mergeIndex = left;
    
    // Merge the temp arrays back into arr[left..right]
    while (leftIndex < leftArray.length && rightIndex < rightArray.length) {
        if (leftArray[leftIndex] <= rightArray[rightIndex]) {
            arr[mergeIndex] = leftArray[leftIndex];
            leftIndex++;
        } else {
            arr[mergeIndex] = rightArray[rightIndex];
            rightIndex++;
        }
        mergeIndex++;
    }
    
    // Copy remaining elements of leftArray
    while (leftIndex < leftArray.length) {
        arr[mergeIndex] = leftArray[leftIndex];
        leftIndex++;
        mergeIndex++;
    }
    
    // Copy remaining elements of rightArray
    while (rightIndex < rightArray.length) {
        arr[mergeIndex] = rightArray[rightIndex];
        rightIndex++;
        mergeIndex++;
    }
}

// Example usage and test cases
function demonstrateMergeSort() {
    const unsortedArray = [64, 34, 25, 12, 22, 11, 90, 5];
    console.log("Original array:", unsortedArray);
    
    // Create a copy for in-place sorting
    const arrayForInPlace = [...unsortedArray];
    
    // Standard merge sort (returns new array)
    const sortedArray = mergeSort(unsortedArray);
    console.log("Sorted array (new):", sortedArray);
    
    // In-place merge sort
    mergeSortInPlace(arrayForInPlace);
    console.log("Sorted array (in-place):", arrayForInPlace);
    
    // Test with different data types
    const stringArray = ["banana", "apple", "cherry", "date"];
    const sortedStrings = mergeSort(stringArray);
    console.log("Sorted strings:", sortedStrings);
}

// Run the demonstration
demonstrateMergeSort();

module.exports = { mergeSort, mergeSortInPlace };

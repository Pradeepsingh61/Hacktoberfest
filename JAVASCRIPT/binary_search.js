/**
 * Binary Search Algorithm Implementation in JavaScript
 * 
 * Binary search is an efficient algorithm for finding an item from a sorted list of items.
 * It works by repeatedly dividing in half the portion of the list that could contain the item,
 * until you've narrowed down the possible locations to just one.
 * 
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */

function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        // Calculate the middle index
        const mid = Math.floor((left + right) / 2);
        
        // If the middle element is the target, return its index
        if (arr[mid] === target) {
            return mid;
        }
        
        // If target is greater, ignore left half
        if (arr[mid] < target) {
            left = mid + 1;
        }
        // If target is smaller, ignore right half
        else {
            right = mid - 1;
        }
    }
    
    // Target not found
    return -1;
}

// Recursive implementation
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if (left > right) {
        return -1; // Target not found
    }
    
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
        return mid;
    }
    
    if (arr[mid] < target) {
        return binarySearchRecursive(arr, target, mid + 1, right);
    } else {
        return binarySearchRecursive(arr, target, left, mid - 1);
    }
}

// Example usage and test cases
function demonstrateBinarySearch() {
    const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
    const target = 7;
    
    console.log("Array:", sortedArray);
    console.log("Target:", target);
    
    // Iterative approach
    const result1 = binarySearch(sortedArray, target);
    console.log(`Iterative Binary Search: Target found at index ${result1}`);
    
    // Recursive approach
    const result2 = binarySearchRecursive(sortedArray, target);
    console.log(`Recursive Binary Search: Target found at index ${result2}`);
    
    // Test with target not in array
    const notFound = binarySearch(sortedArray, 4);
    console.log(`Search for 4: ${notFound === -1 ? 'Not found' : 'Found at index ' + notFound}`);
}

// Run the demonstration
demonstrateBinarySearch();

module.exports = { binarySearch, binarySearchRecursive };

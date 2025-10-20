
import { db, addDoc, collection, serverTimestamp } from './firebase.js';

// ===============================
// 🔹 Save Function
// ===============================

document.getElementById("btnsave").addEventListener("click", async () => {
    try {
        // Collect all field data
        const formData = {
            customerName: document.getElementById("customerName").value.trim(),
            contactNo: document.getElementById("contactNo").value.trim(),
            email: document.getElementById("email").value.trim(),
            kilometerRange: document.getElementById("kilometerRange").value.trim(),
            billName: document.getElementById("billName").value.trim(),
            billAddress: document.getElementById("billAddress").value.trim(),
            cnicNtn: document.getElementById("cnicNtn").value.trim(),
            registrationNo: document.getElementById("registrationNo").value.trim(),
            vehicleType: document.getElementById("vehicleType").value.trim(),
            model: document.getElementById("model").value.trim(),
            vin: document.getElementById("vin").value.trim(),
            advisorName: document.getElementById("advisorName").value.trim(),
            documentNo: document.getElementById("documentNo").value.trim(),
            dateTime: document.getElementById("dateTime").value.trim(),
            serviceOrderNo: document.getElementById("serviceOrderNo").value.trim(),
            createdBy: document.getElementById("createdBy").value.trim(),
            remarks: document.getElementById("remarks").value.trim(),
            timestamp: serverTimestamp(),
        };

        // Save to Firestore
        await addDoc(collection(db, "ServiceOrders"), formData);

        alert("✅ Form data saved successfully to Firestore!");
    } catch (error) {
        console.error("❌ Error saving form:", error);
        alert("Error saving form. Check console for details.");
    }
});



// ===============================
// 🔘 Attach Button Event
// ===============================
document.getElementById("saveBtn").addEventListener("click", saveFormData);

document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('#carSection span');
    const carDiagram = document.getElementById('carDiagram');
    let draggedBtn = null;
    let activeMarkerType = null;

    // drag start
    buttons.forEach(btn => {
        btn.addEventListener('dragstart', () => (draggedBtn = btn));
        btn.addEventListener('touchstart', e => {
            e.preventDefault();
            activeMarkerType = btn;
        });
    });

    carDiagram.addEventListener('dragover', e => e.preventDefault());

    // drop marker
    carDiagram.addEventListener('drop', e => {
        e.preventDefault();
        if (!draggedBtn) return;
        const rect = carDiagram.getBoundingClientRect();
        createMarker(draggedBtn, e.clientX - rect.left, e.clientY - rect.top);
        draggedBtn = null;
    });

    // touch for mobile
    carDiagram.addEventListener('touchstart', e => {
        if (!activeMarkerType) return;
        const touch = e.touches[0];
        const rect = carDiagram.getBoundingClientRect();
        createMarker(activeMarkerType, touch.clientX - rect.left, touch.clientY - rect.top);
        activeMarkerType = null;
    });
});

// create marker using same span + cross inside it
function createMarker(sourceBtn, x, y) {
    const carDiagram = document.getElementById('carDiagram');

    // clone the original marker button
    const newMarker = sourceBtn.cloneNode(true);
    newMarker.draggable = false;
    newMarker.style.position = 'absolute';
    newMarker.style.left = `${x}px`;
    newMarker.style.top = `${y}px`;
    newMarker.style.transform = 'translate(-50%, -50%)';
    newMarker.style.background = '#d9e9ff';
    newMarker.style.border = '1px solid #a3bfff';
    newMarker.style.borderRadius = '15px';
    newMarker.style.padding = '2px 6px';
    newMarker.style.fontSize = '12px';
    newMarker.style.cursor = 'pointer';
    newMarker.style.userSelect = 'none';
    newMarker.style.display = 'inline-flex';
    newMarker.style.alignItems = 'center';
    newMarker.style.gap = '3px';

    // create ❌ button
    const removeBtn = document.createElement('span');
    removeBtn.textContent = '×';
    // removeBtn.style.background = '#ffffffff';
    removeBtn.style.color = '#000000ff';
    removeBtn.style.borderRadius = '50%';
    removeBtn.style.width = '14px';
    removeBtn.style.height = '14px';
    removeBtn.style.fontSize = '15px';
    removeBtn.style.lineHeight = '14px';
    removeBtn.style.textAlign = 'center';
    removeBtn.style.cursor = 'pointer';
    removeBtn.style.display = 'inline-block';

    // remove when cross clicked
    removeBtn.addEventListener('click', e => {
        e.stopPropagation();
        newMarker.remove();
    });

    newMarker.appendChild(removeBtn);
    carDiagram.appendChild(newMarker);
}

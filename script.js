let assets = JSON.parse(localStorage.getItem("assets")) || [];

displayAssets();

function addAsset() {

    let assetId = document.getElementById("assetId").value;
    let assetName = document.getElementById("assetName").value;
    let assignedTo = document.getElementById("assignedTo").value;
    let status = document.getElementById("status").value;

    if(assetId === "" || assetName === "" || assignedTo === ""){
        alert("Please fill all fields");
        return;
    }

    assets.push({
        assetId,
        assetName,
        assignedTo,
        status
    });

    saveData();
    displayAssets();

    document.getElementById("assetId").value = "";
    document.getElementById("assetName").value = "";
    document.getElementById("assignedTo").value = "";
}

function displayAssets() {

    let table = document.getElementById("assetTable");
    table.innerHTML = "";

    assets.forEach((asset,index)=>{

        table.innerHTML += `
        <tr>
            <td>${asset.assetId}</td>
            <td>${asset.assetName}</td>
            <td>${asset.assignedTo}</td>
            <td>${asset.status}</td>
            <td>
                <button class="edit-btn" onclick="editAsset(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteAsset(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function deleteAsset(index){

    if(confirm("Delete this asset?")){
        assets.splice(index,1);
        saveData();
        displayAssets();
    }
}

function editAsset(index){

    let asset = assets[index];

    document.getElementById("assetId").value = asset.assetId;
    document.getElementById("assetName").value = asset.assetName;
    document.getElementById("assignedTo").value = asset.assignedTo;
    document.getElementById("status").value = asset.status;

    assets.splice(index,1);

    saveData();
    displayAssets();
}

function searchAsset(){

    let search = document
    .getElementById("searchBox")
    .value
    .toLowerCase();

    let rows = document.querySelectorAll("#assetTable tr");

    rows.forEach(row => {

        let text = row.innerText.toLowerCase();

        if(text.includes(search)){
            row.style.display = "";
        }
        else{
            row.style.display = "none";
        }
    });
}

function saveData(){
    localStorage.setItem(
        "assets",
        JSON.stringify(assets)
    );
}
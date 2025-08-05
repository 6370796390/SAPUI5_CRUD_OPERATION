sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], (Controller,JSONModel,MessageToast,MessageBox) => {
    "use strict";

    return Controller.extend("btp.crudoperation.controller.View1", {
        onInit() {
            var that = this;
            $.ajax({
                url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Products?$format=json",
                // url:"https://services.odata.org/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Products?$format=json",
                method: "GET",
                dataType: "json",
                success: function (data) {
                    var oModel = new JSONModel(data);
                    that.getView().setModel(oModel, "Products");
                   MessageToast.show("Data loaded successfully!");
                },
                error: function () {
                   MessageToast.show("Failed to load dashboard data.");
                }
            });
        },
       

    onSubmit: function () {
        var oView = this.getView();
        var myKeyVals = {
          ID: parseInt(oView.byId("idInput").getValue()),
          Name: oView.byId("nameInput").getValue(),
          Description: oView.byId("descInput").getValue(),
          ReleaseDate: oView.byId("releaseDateInput").getDateValue(),
          DiscontinuedDate: oView.byId("discontinuedDateInput").getDateValue(),
          Rating: parseInt(oView.byId("ratingInput").getValue()),
          Price: oView.byId("priceInput").getValue()
        };
        if (myKeyVals.ReleaseDate)
          myKeyVals.ReleaseDate = myKeyVals.ReleaseDate.toISOString();
        if (myKeyVals.DiscontinuedDate)
          myKeyVals.DiscontinuedDate = myKeyVals.DiscontinuedDate.toISOString();

        $.ajax({
          method: "POST",
          url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Products",
          data: JSON.stringify(myKeyVals),
          contentType: "application/json",
          dataType: "json",
          success: function () {
            MessageToast.show("Data created successfully!");
          },
          error: function () {
            MessageToast.show("Failed to create data.");
          }
        });
      },
      onPressEdit() {
        var oView = this.getView();
        var oTable = oView.byId("idProductsTable");
        var aSelectedItems = oTable.getSelectedItem().getBindingContext("Products");
        var oData = aSelectedItems.getObject();
        var sID = aSelectedItems.getProperty("ID");

        oView.byId("idInput").setValue(sID).setEnabled(false);
        // var rawDate = oData.ReleaseDate; 
        // var timestamp = parseInt(rawDate.match(/\d+/)[0]);
        // var dateObj = new Date(timestamp);
        // var formattedDate = dateObj.toISOString().split("T")[0];
        // oView.byId("releaseDateInput").setValue(formattedDate);

        

        var oPayload = {
          ID: sID,
          Name: oView.byId("nameInput").getValue(),
          Description: oView.byId("descInput").getValue(),
          ReleaseDate: oView.byId("releaseDateInput").getDateValue(),
          DiscontinuedDate: oView.byId("discontinuedDateInput").getDateValue(),
          Rating: parseInt(oView.byId("ratingInput").getValue()),
          Price: oView.byId("priceInput").getValue()
        };
        

        if (oPayload.ReleaseDate)
          oPayload.ReleaseDate = oPayload.ReleaseDate.toISOString();
        if (oPayload.DiscontinuedDate)
          oPayload.DiscontinuedDate = oPayload.DiscontinuedDate.toISOString();

        
        if (!oPayload.ReleaseDate && !oPayload.DiscontinuedDate){
            MessageBox.show("Please Select The Mandatory fields");
        }
      
        $.ajax({
          method: "PUT",
          url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Products(" + sID + ")",
          data: JSON.stringify(oPayload),
          contentType: "application/json",
          dataType: "json",
          success: function () {
            MessageToast.show("Data updated successfully!");
            oView.getController().loadProductData(); 
          },
          error: function () {
            MessageToast.show("Failed to update data.");
          }
        });
      },
      onPressDelete(){
        var Table = this.getView().byId("idProductsTable");
        var Selected_Items = Table.getSelectedItems();
        var that = this;
        Selected_Items.forEach(function (oItem) {
          var oContext = oItem.getBindingContext("Products");
          var sID = oContext.getProperty("ID");
        $.ajax({
            method: "DELETE",
            url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Products(" + sID + ")",
            contentType: "application/json",
            dataType: "json",
            success: function () {
              MessageToast.show("Data Deleted successfully!");
              that.loadProductData();
            },
            error: function () {
              MessageToast.show("Failed to Deleted data.");
            }
          });
        });
      }

    });
});
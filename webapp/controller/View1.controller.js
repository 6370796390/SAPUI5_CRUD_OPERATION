sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/Fragment"
], (Controller,JSONModel,MessageToast,MessageBox,Fragment) => {
    "use strict";

    return Controller.extend("btp.crudoperation.controller.View1", {
        onInit() {
            var that = this;
            // var sID = 6;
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

            $.ajax({
              url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Suppliers?$format=json",
              method: "GET",
              dataType: "json",
              success: function (data) {
                  var oModel = new JSONModel(data);
                  that.getView().setModel(oModel, "Suppliers");
                  MessageBox.show("Suppliers Data loaded successfully!");
              },
              error: function () {
                MessageBox.show(" Suppliers Failed to load dashboard data.");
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
      }, 
      onDelete() {
        // var oButton = oEvent.getSource(); 
        // var oContext = oButton.getBindingContext("Suppliers"); 
        // var sID = oContext.getProperty("ID");
        // var that = this;
        // console.log("Deleting Supplier ID:", sID);
        // $.ajax({
        //     method: "DELETE",
        //     url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Products(" + sID + ")",
        //     contentType: "application/json",
        //     dataType: "json",
        //     success: function () {
        //         MessageToast.show("Suppliers Data deleted successfully!");
        //         that.loadProductData(); 
        //     },
        //     error: function () {
        //         MessageToast.show("Failed to delete Suppliers data.");
        //     }
        // });
        var Table = this.getView().byId("table");
        var Selected_Items = Table.getSelectedItems();
        var that = this;
        Selected_Items.forEach(function (oItem) {
          var oContext = oItem.getBindingContext("Suppliers");
          var sID = oContext.getProperty("ID");
        $.ajax({
            method: "DELETE",
            url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Suppliers(" + sID + ")",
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
    },
    onEdit(){
      var oView = this.getView();
      var oTable = oView.byId("table");
      var aSelectedItems = oTable.getSelectedItem().getBindingContext("Suppliers");
      var oData = aSelectedItems.getObject();
      var sID = aSelectedItems.getProperty("ID");
      oView.byId("id_Input").setValue(sID).setEnabled(false);
      
      var oPayload = {
        ID: sID,
        Name: oView.byId("name_Input").getValue(),
        Street: oView.byId("street_Input").getValue(),
        City: oView.byId("city_Input").getValue(),
        State: oView.byId("state_Input").getValue(),
        ZipCode: oView.byId("ZipCode_Input").getValue(),
        Country:oView.byId( "Country_Input").getValue()
      };
      
      this.onpressSubmit(sID,oPayload);
    },
    show_validation:function(oPayload){
      if(!oPayload.City){
          MessageBox.show("Please Select The Mandatory fields");
          return;
        }
    },
    onpressSubmit(sID,oPayload){
      $.ajax({
        method: "PUT",
        url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Suppliers(" + sID + ")",
        data: JSON.stringify(oPayload),
        contentType: "application/json",
        dataType: "json",
        
        success: function () {
          MessageToast.show("Data Updated successfully!");
        },
        error: function () {
          // if(!oPayload.City){
          //   MessageBox.show("Please Select The Mandatory fields");
          //   return;
          // }
          this.show_validation(oPayload);
          MessageToast.show("Failed to Update data.");
        }
      });
    },
    async onEditProduct() {
      const oView = this.getView();
      const oTable = oView.byId("idProductsTable");
      const oSelectedItem = oTable.getSelectedItem();
      if (!oSelectedItem) {
          sap.m.MessageBox.warning("Please select a product to edit.");
          return;
      }
      if (!this.oProductDialog) {
        this.oProductDialog = await this.loadFragment({
            name: "btp.crudoperation.view.EditProduct"
        });
        oView.addDependent(this.oProductDialog);
    }
    const oDialog = this.oProductDialog;
    oDialog.open();
    const oContext = oSelectedItem.getBindingContext("Products");
    const sID = oContext.getProperty("ID");
    const oData = oContext.getObject();
    this.getView().byId("idInput").setValue(sID).setEnabled(false);
    this.getView().byId("nameInput").setValue(oData.Name)
    this.getView().byId("descInput").setValue(oData.Description);
    // this.getView().byId("releaseDateInput").setValue(oData.ReleaseDate);
    // this.getView().byId("discontinuedDateInput").setValue(oData.DiscontinuedDate);
    this.getView().byId("ratingInput").setValue(oData.Rating);
    this.getView().byId("priceInput").setValue(oData.Price);
  },
  onSubmitPress: function () {
    const oView = this.getView();
    const oDialog = this.oProductDialog;

    const sID = parseInt(oView.byId("idInput").getValue(), 10); 
    function getISODate(sDateInputId, isRequired) {
      const sDateValue = oView.byId(sDateInputId).getValue();
      if (!sDateValue) {
          if (isRequired) {
              sap.m.MessageBox.warning("Release Date is required.");
              throw new warning("Release Date is required");
          }
          return null;
      }
      const date = new Date(sDateValue);
      if (isNaN(date)) {
          sap.m.MessageBox.error("Invalid date format for " + sDateInputId);
          throw new Error("Invalid date format");
      }
      return date.toISOString();
  }

  let oPayload;
  try {
      oPayload = {
          ID: sID,
          Name: oView.byId("nameInput").getValue(),
          Description: oView.byId("descInput").getValue(),
          ReleaseDate: getISODate("releaseDateInput", true),
          DiscontinuedDate: getISODate("discontinuedDateInput", false), 
          Rating: parseInt(oView.byId("ratingInput").getValue(), 10) || 0,
          Price:  oView.byId("priceInput").getValue() 
          ? parseFloat(oView.byId("priceInput").getValue()).toFixed(2) 
          : "0.00"
      };
  } catch (err) {
      console.warn("Validation stopped submit:", err.message);
      return;
  }

  $.ajax({
    method: "PUT",
    url: "./Northwind/V2/(S(1xpljtgvlzotelatmkwlilrz))/OData/OData.svc/Products(" + sID + ")",
    data: JSON.stringify(oPayload),
    contentType: "application/json",
    dataType: "json",
    success: function () {
        sap.m.MessageToast.show("Product updated successfully!");
        oDialog.close();
        oView.getController().loadProductData();
    },
    error: function () {
        sap.m.MessageBox.error("Failed to update product.");
        // console.error("Detailed error:", xhr.responseText);
    }
});
},
  
    onpressCancel(){
      this.byId("showProduct").close();
      MessageToast.show(`You Cancelled`);
    }

    });

});
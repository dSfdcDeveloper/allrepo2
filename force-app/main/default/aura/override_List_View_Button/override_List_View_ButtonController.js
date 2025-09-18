({
    startFlow: function (component, event, helper) {
        // Get the flow component
        const flow = component.find("flowData");
        
        // Check if the flow component is found
        if (flow) {
            // Start the Flow
            flow.startFlow(component.get("v.flowName"));
        } else {
            console.error("Flow component not found");
        }
    },
    closeModal: function (component, event, helper) {
        // Close the modal by setting 'isOpen' to false
        component.set("v.isOpen", false);

        // Get the navigation service
        var navService = component.find("navService");

        // Check if the navigation service is available
        if (navService) {
            // Navigate to the Case List View page
            var pageReference = {
                type: "standard__objectPage",
                attributes: {
                    objectApiName: "Case",
                    actionName: "list"
                }
            };

            // Navigate to the list view page
            navService.navigate(pageReference);
        } else {
            console.error("Navigation service is not available.");
        }
    }
})